/**
 * The wavelet map, reproduced from the one the Oxynet application draws.
 *
 * Since core v91 the app overlays three layers of time against log period. The
 * base layer, always drawn, is ventilation: the map the episode boxes are found
 * on, in red, its opacity on one fixed log scale of multiples of the
 * recording's own background (clear at 1x, full at 50x). Boxes are white:
 * solid when CO2 confirmed the episode, dashed when it did not, dotted when the
 * rhythm is outside the 25 to 140 s band Oxynet grades. The edges of the record,
 * where the wavelet overlaps the end of the data, are hatched.
 * `ventilationRatio` and `layerURI` draw that base layer for print, with core's
 * own construction (oxynet/eob/events.py `normalised_spectrogram`): a 300 s
 * rolling-mean detrend on a 1 s grid, a Morlet transform (w0 = 6), and power
 * divided by a background fitted across periods with the graded band
 * down-weighted. The older `morletPower` below normalises each period by its
 * own median over time, which core rejected for the detector (a sustained
 * oscillation raises its own median); it stays for the small illustrations.
 *
 * HONESTY NOTE, and it belongs in the caption of any figure built from this:
 * the map itself is computed here, from the same ventilation trace, because the
 * MCP surface returns the episode list without the raster behind it. Everything
 * *quantitative* on the figure (the episode bounds, its period band, its
 * amplitude, its corroboration) is what the API returned. The map is the
 * backdrop that shows what the detector was looking at, not a measurement.
 */

import { deflateSync } from 'node:zlib'

// ---------------------------------------------------------------- PNG
const CRC_TABLE = (() => {
  const t = new Int32Array(256)
  for (let n = 0; n < 256; n++) {
    let c = n
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1
    t[n] = c
  }
  return t
})()

function crc32(buf) {
  let c = -1
  for (let i = 0; i < buf.length; i++) c = CRC_TABLE[(c ^ buf[i]) & 0xff] ^ (c >>> 8)
  return (c ^ -1) >>> 0
}

function chunk(type, data) {
  const len = Buffer.alloc(4)
  len.writeUInt32BE(data.length)
  const body = Buffer.concat([Buffer.from(type, 'ascii'), data])
  const crc = Buffer.alloc(4)
  crc.writeUInt32BE(crc32(body))
  return Buffer.concat([len, body, crc])
}

/** Encode an RGB raster (w*h*3 bytes) as a PNG data URI. */
export function pngDataURI(rgb, w, h) {
  const ihdr = Buffer.alloc(13)
  ihdr.writeUInt32BE(w, 0)
  ihdr.writeUInt32BE(h, 4)
  ihdr[8] = 8 // bit depth
  ihdr[9] = 2 // truecolour
  const raw = Buffer.alloc(h * (w * 3 + 1))
  for (let y = 0; y < h; y++) {
    raw[y * (w * 3 + 1)] = 0 // filter: none
    rgb.copy ? rgb.copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3)
             : Buffer.from(rgb).copy(raw, y * (w * 3 + 1) + 1, y * w * 3, (y + 1) * w * 3)
  }
  const png = Buffer.concat([
    Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]),
    chunk('IHDR', ihdr),
    chunk('IDAT', deflateSync(raw, { level: 9 })),
    chunk('IEND', Buffer.alloc(0)),
  ])
  return 'data:image/png;base64,' + png.toString('base64')
}

// ---------------------------------------------------------------- palette
/** magma, the application's default, as anchor stops. */
const MAGMA = [
  [0, 0, 4], [28, 16, 68], [79, 18, 123], [129, 37, 129], [181, 54, 122],
  [229, 80, 100], [251, 135, 97], [254, 194, 135], [252, 253, 191],
]

export function magma(x) {
  const t = Math.max(0, Math.min(1, x)) * (MAGMA.length - 1)
  const i = Math.floor(t)
  const f = t - i
  const a = MAGMA[i]
  const b = MAGMA[Math.min(i + 1, MAGMA.length - 1)]
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f]
}

export function magmaCSS(stops = 6) {
  return Array.from({ length: stops }, (_, i) => {
    const [r, g, b] = magma(i / (stops - 1))
    return `rgb(${r | 0},${g | 0},${b | 0}) ${((i / (stops - 1)) * 100).toFixed(0)}%`
  }).join(', ')
}

// ---------------------------------------------------------------- transform
/** Linear resample of scattered (t, y) onto a uniform grid. */
function resample(t, y, dt, tEnd) {
  const n = Math.floor(tEnd / dt) + 1
  const out = new Float64Array(n)
  let j = 0
  for (let i = 0; i < n; i++) {
    const x = i * dt
    while (j < t.length - 2 && t[j + 1] < x) j++
    const t0 = t[j]
    const t1 = t[j + 1] ?? t0 + 1
    const f = t1 === t0 ? 0 : (x - t0) / (t1 - t0)
    out[i] = y[j] + ((y[j + 1] ?? y[j]) - y[j]) * Math.max(0, Math.min(1, f))
  }
  return out
}

/** Subtract a centred moving average, so the ramp does not swamp the rhythm. */
function detrend(y, win) {
  const n = y.length
  const half = Math.max(1, Math.round(win / 2))
  const out = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - half)
    const b = Math.min(n, i + half + 1)
    let s = 0
    for (let k = a; k < b; k++) s += y[k]
    out[i] = y[i] - s / (b - a)
  }
  return out
}

/**
 * Continuous wavelet transform with a Morlet wavelet, w0 = 6.
 *
 * Returns power normalised to its own maximum, as an array of rows, one per
 * period, ordered from the longest period to the shortest so it can be written
 * straight into a raster with the long periods on top.
 */
export function morletPower(t, y, { dt = 2, periods, trendWin = 60 } = {}) {
  const tEnd = t[t.length - 1]
  const grid = detrend(resample(t, y, dt, tEnd), Math.round(trendWin / dt))
  const n = grid.length
  const w0 = 6
  const rows = []
  for (const T of periods) {
    // Fourier period to Morlet scale
    const s = (T * (w0 + Math.sqrt(2 + w0 * w0))) / (4 * Math.PI) / dt
    const half = Math.min(n, Math.ceil(4 * s))
    const kr = new Float64Array(2 * half + 1)
    const ki = new Float64Array(2 * half + 1)
    for (let k = -half; k <= half; k++) {
      const u = k / s
      const env = Math.exp(-0.5 * u * u) / Math.sqrt(s)
      kr[k + half] = env * Math.cos(w0 * u)
      ki[k + half] = env * Math.sin(w0 * u)
    }
    const row = new Float64Array(n)
    for (let i = 0; i < n; i++) {
      let re = 0
      let im = 0
      for (let k = -half; k <= half; k++) {
        const j = i + k
        if (j < 0 || j >= n) continue
        re += grid[j] * kr[k + half]
        im += grid[j] * ki[k + half]
      }
      row[i] = re * re + im * im
    }
    rows.push(row)
  }
  // Normalise each period against its OWN median across the test, not against
  // the global maximum. Two reasons, and the second is the important one:
  // absolute power falls off steeply with period, so a global scale paints the
  // slowest periods bright everywhere and buries a short-period episode; and
  // "how far this rhythm stands above this recording's own background at that
  // period" is exactly the quantity the engine reports as clarity. So the
  // colour on the map means the same thing as the number in the payload.
  for (const r of rows) {
    const sorted = Array.from(r).sort((a, b) => a - b)
    const med = sorted[sorted.length >> 1] || 1e-12
    for (let i = 0; i < r.length; i++) r[i] = r[i] / med
  }
  let max = 0
  for (const r of rows) for (const v of r) if (v > max) max = v
  if (max > 0) for (const r of rows) for (let i = 0; i < r.length; i++) r[i] /= max
  return { rows, n, dt }
}

/** Log-spaced periods, longest first, matching the app's axis direction. */
export function logPeriods(lo, hi, count) {
  const a = Math.log(hi)
  const b = Math.log(lo)
  return Array.from({ length: count }, (_, i) => Math.exp(a + ((b - a) * i) / (count - 1)))
}

/** Build the raster: rows already ordered long period to short. */
export function rasterURI({ rows, n }, { gamma = 0.45 } = {}) {
  const h = rows.length
  const buf = Buffer.alloc(n * h * 3)
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < n; c++) {
      const [rr, gg, bb] = magma(Math.pow(rows[r][c], gamma))
      const o = (r * n + c) * 3
      buf[o] = rr
      buf[o + 1] = gg
      buf[o + 2] = bb
    }
  }
  return pngDataURI(buf, n, h)
}

// ---------------------------------------------------------------- the app's base layer
// Core's constants, restated: oxynet/eob/events.py EVENT_PERIODS, features.py
// EOB_PERIOD_MIN/MAX and the 300 s detrend of normalised_spectrogram, margin.py
// COI_EFOLDS. The strength scale is ui/src/lib/eovLayers.ts.
export const EVENT_PERIODS = Array.from({ length: 60 }, (_, i) =>
  Math.exp(Math.log(20) + ((Math.log(250) - Math.log(20)) * i) / 59))
export const GRADED_BAND = [25, 140]
export const STRENGTH_CAP = 50
export const DETECTION_X = 3
export const VE_RGB = [248, 113, 113]

/** Opacity for a value in multiples of background, on the app's fixed log scale. */
export function strengthAlpha(v) {
  if (!(v > 1)) return 0
  return Math.min(1, Math.log(v) / Math.log(STRENGTH_CAP))
}

/** Core's background: weighted log-log line, band down-weighted, two refits. */
function backgroundSpectrum(periods, meanPower) {
  const lp = periods.map(Math.log)
  const lq = meanPower.map((q) => Math.log(Math.max(q, 1e-30)))
  let w = periods.map((p) => (p >= GRADED_BAND[0] && p <= GRADED_BAND[1] ? 0.15 : 1))
  // numpy.polyfit's `w` multiplies the residual, so the least-squares weight
  // is w squared.
  const fit = (ww) => {
    let sw = 0, sx = 0, sy = 0, sxx = 0, sxy = 0
    for (let i = 0; i < lp.length; i++) {
      const v = ww[i] * ww[i]
      sw += v; sx += v * lp[i]; sy += v * lq[i]; sxx += v * lp[i] * lp[i]; sxy += v * lp[i] * lq[i]
    }
    const slope = (sw * sxy - sx * sy) / (sw * sxx - sx * sx)
    return [slope, (sy - slope * sx) / sw]
  }
  for (let pass = 0; pass < 2; pass++) {
    const [a, b] = fit(w)
    w = w.map((v, i) => v * Math.exp(-Math.max(0, lq[i] - (a * lp[i] + b))))
  }
  const [a, b] = fit(w)
  return lp.map((x) => Math.exp(a * x + b))
}

/**
 * Ventilation's wavelet power in multiples of its fitted background, as the
 * app's base layer: `rows` from the longest period to the shortest, on a 1 s
 * grid starting at the first sample, with `edge` (seconds from each end inside
 * the cone of influence) per row.
 */
export function ventilationRatio(t, y) {
  const t0 = t[0]
  const tEnd = t[t.length - 1]
  const n = Math.floor(tEnd - t0) + 1
  const grid = new Float64Array(n)
  let j = 0
  for (let i = 0; i < n; i++) {
    const x = t0 + i
    while (j < t.length - 2 && t[j + 1] < x) j++
    const f = t[j + 1] === t[j] ? 0 : (x - t[j]) / (t[j + 1] - t[j])
    grid[i] = y[j] + (y[j + 1] - y[j]) * Math.max(0, Math.min(1, f))
  }
  // pandas rolling(300, center=True, min_periods=50).mean()
  const win = 300
  const resid = new Float64Array(n)
  for (let i = 0; i < n; i++) {
    const a = Math.max(0, i - Math.floor(win / 2))
    const b = Math.min(n, i - Math.floor(win / 2) + win)
    let s = 0
    for (let k = a; k < b; k++) s += grid[k]
    resid[i] = b - a >= 50 ? grid[i] - s / (b - a) : 0
  }
  let mean = 0
  for (const v of resid) mean += v
  mean /= n
  for (let i = 0; i < n; i++) resid[i] -= mean

  // Core's transform exactly (oxynet/eob/wavelet.py cwt_morlet): the analytic
  // Morlet in the frequency domain, psi = pi^-1/4 exp(-(s w - w0)^2 / 2) on
  // positive frequencies, times sqrt(s), over the DFT of the whole record. A
  // DFT is circular, so the record wraps at its ends, which is why the edges
  // are marked (`edge`) rather than trusted. A direct DFT, restricted to the
  // frequencies where psi is not negligible, keeps it exact without an FFT.
  const w0 = 6
  const periods = EVENT_PERIODS
  const cosT = new Float64Array(n), sinT = new Float64Array(n)
  for (let k = 0; k < n; k++) { cosT[k] = Math.cos((2 * Math.PI * k) / n); sinT[k] = Math.sin((2 * Math.PI * k) / n) }
  const Xr = new Float64Array(n), Xi = new Float64Array(n)
  for (let k = 0; k < n; k++) {
    let re = 0, im = 0
    for (let i = 0; i < n; i++) { const m = (k * i) % n; re += resid[i] * cosT[m]; im -= resid[i] * sinT[m] }
    Xr[k] = re; Xi[k] = im
  }
  const omega = (k) => (2 * Math.PI * (k < n / 2 ? k : k - n)) / n
  const power = []
  for (const T of periods) {
    const s = (T * (w0 + Math.sqrt(2 + w0 * w0))) / (4 * Math.PI)
    const ks = []
    for (let k = 1; k < n; k++) {
      const w = omega(k)
      if (w <= 0) continue
      const ps = Math.PI ** -0.25 * Math.exp(-0.5 * (s * w - w0) ** 2) * Math.sqrt(s)
      if (ps > 1e-12) ks.push([k, ps])
    }
    const row = new Float64Array(n)
    for (let i = 0; i < n; i++) {
      let re = 0, im = 0
      for (const [k, ps] of ks) {
        const m = (k * i) % n
        re += ps * (Xr[k] * cosT[m] - Xi[k] * sinT[m])
        im += ps * (Xr[k] * sinT[m] + Xi[k] * cosT[m])
      }
      row[i] = (re * re + im * im) / (n * n)
    }
    power.push(row)
  }
  const meanPower = power.map((r) => r.reduce((a, b) => a + b, 0) / n)
  const bg = backgroundSpectrum(periods, meanPower)
  const ratio = power.map((r, k) => r.map((v) => (bg[k] > 0 ? v / bg[k] : 0)))
  const edge = periods.map((T) => Math.SQRT2 * (T * (w0 + Math.sqrt(2 + w0 * w0))) / (4 * Math.PI))
  // longest period first, so the raster can be written with long periods on top
  return {
    rows: ratio.slice().reverse(),
    periods: periods.slice().reverse(),
    edge: edge.slice().reverse(),
    n, t0,
  }
}

/** The base layer as the app draws it: red, opacity on the fixed log scale, on black. */
export function layerURI({ rows, n }, rgb = VE_RGB) {
  const h = rows.length
  const buf = Buffer.alloc(n * h * 3)
  for (let r = 0; r < h; r++) {
    for (let c = 0; c < n; c++) {
      const a = strengthAlpha(rows[r][c])
      const o = (r * n + c) * 3
      buf[o] = rgb[0] * a
      buf[o + 1] = rgb[1] * a
      buf[o + 2] = rgb[2] * a
    }
  }
  return pngDataURI(buf, n, h)
}
