/** Part Two: what the engine measures. Pages 12 to 20. */

import { L, GREEN, ACCENT_TEXT, BLUE, WARN, MONO } from '../tokens.mjs'
import {
  page, runhead, folio, grid, wide, eyebrow, h1, stand,
  railBlock, rp, callout, caption, code, table, betaChip, SEP,
} from '../lib.mjs'
import { xref } from '../toc.mjs'
import { api, preds, figThresholds, figIntegrity, figOscillation, figSubstrate, figWavelet, figProbabilities } from '../figures.mjs'

const rh = (right) => runhead(`Part Two ${SEP} What the engine measures`, right)

/** A long string from the API, broken over payload lines at word boundaries. */
function wrapped(text, width, indent) {
  const lines = ['']
  for (const word of text.split(' ')) {
    const last = lines[lines.length - 1]
    if (last && (last + ' ' + word).length > width) lines.push(word)
    else lines[lines.length - 1] = last ? `${last} ${word}` : word
  }
  return lines.join('\n' + ' '.repeat(indent))
}

/** Small counts as words, at the start of a sentence. */
const COUNT = ['None', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve']

/** Four stat tiles under a figure. */
function tiles(items, gap = 24) {
  return `<div style="display:grid;grid-template-columns:repeat(${items.length},minmax(0,1fr));gap:18px;margin-top:${gap}px;padding-top:${gap - 6}px;border-top:1px solid ${L.line}">
    ${items.map(([k, v, sub]) => `
      <div>
        <p style="font-family:${MONO};font-size:9px;letter-spacing:.16em;text-transform:uppercase;color:${ACCENT_TEXT};margin:0 0 6px">${k}</p>
        <p style="font-size:21px;font-weight:600;color:${L.strong};margin:0 0 3px;letter-spacing:-.01em">${v}</p>
        <p style="font-size:11.5px;line-height:1.45;color:${L.subtle};margin:0">${sub}</p>
      </div>`).join('')}
  </div>`
}

/** Three explanatory columns under a figure. */
function columns(items) {
  return `<div style="display:grid;grid-template-columns:repeat(${items.length},minmax(0,1fr));gap:24px;margin-top:24px;padding-top:18px;border-top:1px solid ${L.line}">
    ${items.map(([h, b]) => `
      <div>
        <p style="font-family:${MONO};font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:${ACCENT_TEXT};margin:0 0 7px">${h}</p>
        <p style="font-size:12.5px;line-height:1.55;color:${L.body};margin:0">${b}</p>
      </div>`).join('')}
  </div>`
}

const payloadHead = (endpoint, body) => `
  <h2 style="font-size:22px;margin-bottom:5px">What the API returned</h2>
  ${caption(`${endpoint} &nbsp;&nbsp; ${body}`, 'margin:0 0 11px')}`

// ------------------------------------------------------------------ p.12
export function technology() {
  const layer = (label, title, body) => `
    <div style="padding:10px 0;border-top:1px solid ${L.line}">
      <div style="display:flex;justify-content:space-between;align-items:baseline;gap:14px">
        <span style="font-size:15px;font-weight:600;color:${L.strong}">${title}</span>
        <span style="font-family:${MONO};font-size:9px;letter-spacing:.14em;text-transform:uppercase;color:${L.faint};flex-shrink:0">${label}</span>
      </div>
      <p style="font-size:13px;line-height:1.55;color:${L.body};margin:4px 0 0">${body}</p>
    </div>`

  const main = `
    ${eyebrow(`Part Two ${SEP} 2.1`)}
    ${h1('The technology', 'margin-bottom:16px')}
    <p style="font-size:19px;line-height:1.45;font-weight:500;color:${L.strong};margin:0 0 18px;max-width:600px">Signal processing, machine learning and deep learning, applied to a signal that has had comparatively little of it.</p>
    ${layer('Signal processing', 'Conditioning, spectral analysis, phase',
      'Sampling-aware per-channel smoothing, resampling to a common grid, continuous wavelet analysis over the oscillation band, cross-channel coherence and phase. Deterministic arithmetic, and where signal integrity is decided.')}
    ${layer('Machine learning', 'Versioned models, best measured first',
      'Gradient-boosted trees and neural networks, kept as versions in a registry that change as the evidence does. With no model named, the best measured method for the recording answers, usually a committee of Oxynet’s models. Where that cannot run, one method answers and says why, so a file without end-tidal gases is still analysed.')}
    ${layer('Representation learning', 'Structure without labels',
      'An unsupervised representation learned from the recordings themselves, in which the intensity domains appear as regions with width. A transition then has an extent that can be measured, instead of being treated as an instant.')}
    ${layer('Ablation', 'Not every channel, every time',
      'Promoted models do not all need the same inputs, and the registry records what each one requires so a caller can check before uploading. Withholding channels during evaluation is how that is established: a model needing five channels where three carry the signal cannot run on a large share of the exports in the field.')}
    ${layer('Self-supervised learning', 'In development, not deployed',
      'Pretraining on unlabelled recordings before fine-tuning on the labelled ones. The corpus is far larger than its labelled subset, so this is where the next gain is expected. It is in no promoted model today and nothing here rests on it.')}`

  const rail =
    railBlock('accent', 'Which method answered',
      rp('With no model named, the response names the method chosen, the reason, and the evidence the choice rests on.') +
      rp('A key reaches only the models it holds. A committee member it cannot name is listed with the reason it was withheld.', true)) +
    railBlock('surface', 'Named, versioned, pinned',
      rp('Models carry names rather than architecture strings, and each is a version kept in a registry. <span class="mono" style="font-size:11.5px">/v1/capabilities</span> lists the models a key can run, each with what it is best for.') +
      rp('The manifest wins: the version pinned server-side is served whatever a client asks for, and the response says which one answered.', true)) +
    railBlock('warn', 'Deterministic by design',
      rp('The same recording returns the same numbers on the same model version. There is no sampling, no temperature and no run-to-run variation, and when the served version changes the response names the new one.', true))

  return page({ id: 'p12', body: rh('2.1 The technology') + grid(main, rail) + folio('12') })
}

// ------------------------------------------------------------------ p.13
export function qualityLeft() {
  const m = api.metrics
  const main = `
    ${eyebrow(`Part Two ${SEP} 2.2 ${SEP} Worked example`)}
    ${h1('Whether the numbers can be believed', 'max-width:560px;margin-bottom:14px')}
    ${stand('Before any physiology is reported, the engine establishes whether the recording can support it, in terms that describe the file, not the patient.', 'max-width:600px;margin-bottom:8px')}
    <div style="margin-top:20px">${figIntegrity()}</div>
    ${caption(`Two raw series exactly as the recording holds them, one value per second, with a conditioned trace running through each. The ringed samples sit more than four median absolute deviations from the local median: that rule is applied here, to show what conditioning has to contend with, and is not a flag the API returns. The shaded span at the start is the resting portion the substrate analysis dropped before taking its windows, ${api.substrate.flags[0].detail.match(/(\d+) resting samples/)[1]} samples of it. The intensity domains are not drawn on this figure. They are a physiological result, and this page is about whether the recording can support one.`, 'max-width:620px')}
    ${columns([
      ['Gas agreement', 'Do the channels behave as the physiology requires? A cart with a drifting analyser fails here while every individual trace still looks plausible.'],
      ['Sampling adequacy', 'Which oscillation periods can this file resolve at all? Coarse sampling narrows the searchable band; it does not invalidate the recording, and the narrowing is reported.'],
      ['Clock integrity', 'Many carts restart the clock at each phase transition, which makes the raw duration meaningless. A repair is always reported, never silently applied.'],
    ])}`

  return page({ id: 'p13', body: rh('2.2 Signal quality') + wide(main) + folio('13') })
}

// ------------------------------------------------------------------ p.14
export function qualityRight() {
  const m = api.metrics
  const payload = `{
  "gas_quality": {
    "verdict": "${m.gas_quality.verdict}",
    "n_checks": ${m.gas_quality.n_checks},
    "n_passed": ${m.gas_quality.n_passed},
    "vco2_coherence": ${m.gas_quality.vco2_coherence},
    "vco2_phase_error_deg": ${m.gas_quality.vco2_phase_error_deg.toFixed(2)}
  },
  "sampling_adequacy": {
    "raw_interval_s": ${m.sampling_adequacy.raw_interval_s},
    "period_floor_s": ${m.sampling_adequacy.period_floor_s},
    "period_ceiling_s": ${m.sampling_adequacy.period_ceiling_s},
    "band_narrowed": ${m.sampling_adequacy.band_narrowed}
  },
  "clock_integrity": {
    "raw_span_s": ${m.clock_integrity.raw_span_s},
    "repair_applied": ${m.clock_integrity.repair_applied}
  }
}`

  const main = `
    ${payloadHead('POST /v1/cpet/&#123;id&#125;/compute', '&#123;"metrics": [...]&#125;')}
    ${code(payload)}
    <div style="margin-top:20px;padding-top:16px;border-top:1px solid ${L.line}">
      <h3>Phase recognition, and the error it carries</h3>
      <p style="font-size:14px;line-height:1.6;margin-bottom:10px">A recording is not all exercise. It contains rest, a warm-up, the test and a recovery, and most measurements are meaningless taken across the wrong one. The engine annotates the phases rather than cropping to them, so a consumer can see what was excluded.</p>
      <p style="font-size:14px;line-height:1.6;margin:0">The boundaries are estimated, with a mean error of about thirty-four seconds. That is why peak oxygen uptake is taken over the whole record instead of the detected exercise phase: the peak sits at the boundary, where the error bites.</p>
    </div>
    <div style="margin-top:14px">${callout(`A file can fail every check and come from a healthy subject. <b style="color:${L.strong}">An absent check is not a passed check:</b> <span class="mono" style="font-size:11.5px">n_checks</span> reports how many were runnable.`)}</div>
`

  return page({ id: 'p14', body: rh('2.2 Signal quality') + wide(main) + folio('14') })
}

// ------------------------------------------------------------------ p.15
export function thresholdsLeft() {
  const main = `
    ${eyebrow(`Part Two ${SEP} 2.3 ${SEP} Worked example`)}
    ${h1('Where VT1 and VT2 sit, and whether they are there at all', 'max-width:560px;margin-bottom:14px')}
    ${stand('The entry product, and the part most often read differently by two competent people looking at the same test.', 'max-width:600px;margin-bottom:4px')}
    <div style="margin-top:14px">${figThresholds()}</div>
    ${caption('Both panels against oxygen uptake, which is the axis these are read on, every sample, unsmoothed. Above, ventilation. Below, the ventilatory equivalents, where the textbook criteria live: VT1 sits at the nadir of the equivalent for oxygen while the one for carbon dioxide is still flat, and VT2 where the carbon dioxide equivalent turns up as well. The equivalents come from the file\'s own columns and the dashed lines are what the model returned, so the reader can judge whether the two agree.', 'max-width:620px')}
    <div style="margin-top:14px;padding-top:12px;border-top:1px solid ${L.line}">
      <h3 style="margin-bottom:6px">What one network emits</h3>
      ${figProbabilities()}
      ${caption(`Three class probabilities every second, stacked, from one of Oxynet's networks, called on the recording's rows directly. Its thresholds are a detector run over these curves, which is why a subject who never leaves the moderate domain never produces a crossing: here ${preds._provenance.vt1_time_s} and ${preds._provenance.vt2_time_s} seconds. The answer opposite, given when no model is named, comes from a committee of Oxynet's models, which emits no such curves: ${api.vt.findings.vt1_time_s} and ${api.vt.findings.vt2_time_s} seconds.`, 'max-width:620px')}
    </div>`

  return page({ id: 'p15', body: rh('2.3 Ventilatory thresholds') + wide(main) + folio('15') })
}

// ------------------------------------------------------------------ p.16
export function thresholdsRight() {
  const f = api.vt.findings
  const p = api.vt.provenance
  const s = api.stored_labels
  const payload = `{
  "analysis": "vt",
  "status": "ok",
  "findings": {
    "vt1_time_s": ${f.vt1_time_s},
    "vt2_time_s": ${f.vt2_time_s},
    "vt1_vo2_ml_min": ${f.vt1_vo2_ml_min},
    "vt2_vo2_ml_min": ${f.vt2_vo2_ml_min}
  },
  "quality": "${api.vt.quality}",
  "confidence": ${JSON.stringify(api.vt.confidence)},
  "provenance": {
    "model": "${p.model}",
    "model_version": "${p.model_version}",
    "analysis_version": "${p.analysis_version}",
    "latency_ms": ${p.latency_ms}
  }
}`
  // From the recorded responses, never typed: the thresholds moved when the default
  // became the committee (v86), and typed rows kept gandalf's.
  const n = (x) => Math.round(x).toLocaleString('en-GB')
  const d = (a, b) => { const v = Math.round(b - a); return `${v > 0 ? '+' : v < 0 ? '\u2212' : ''}${Math.abs(v)}` }
  const rows = [
    ['VT1', n(s.vt1_vo2_ml_min), n(f.vt1_vo2_ml_min), d(s.vt1_vo2_ml_min, f.vt1_vo2_ml_min)],
    ['VT2', n(s.vt2_vo2_ml_min), n(f.vt2_vo2_ml_min), d(s.vt2_vo2_ml_min, f.vt2_vo2_ml_min)],
  ]

  const main = `
    ${payloadHead('POST /v1/cpet/&#123;id&#125;/analyze', '&#123;"analyses": ["vt"]&#125;')}
    ${code(payload)}
    <div style="display:grid;grid-template-columns:428px 212px;gap:30px;margin-top:20px;align-items:start">
      <div>
        <h3>Against the label the file carried</h3>
        <p style="font-size:13.5px;line-height:1.55;margin-bottom:12px">This test was published with its thresholds marked. They were not shown to the model.</p>
        ${table(['', 'Stored label', 'Oxynet', '&#916;'], rows, { align: ['left', 'right', 'right', 'right'] })}
        ${caption('Oxygen uptake in mL/min. One test is an illustration, not an evaluation: a model is measured across centres before it is relied on.')}
      </div>
      <div>${railBlock('accent', 'Measured, then relied on',
        rp('Every model the service runs is measured against expert labels across centres before the router relies on it. With no model named, the best measured method answers.', true))}</div>
    </div>
    <div style="margin-top:16px;padding-top:14px;border-top:1px solid ${L.line}">
      <h3>A threshold that is not there</h3>
      <p style="font-size:14px;line-height:1.6;margin:0">In a symptom-limited clinical cohort a subject may stop before a threshold is crossed, and a model constrained to return two numbers will place them somewhere. The current generation answers the presence question separately from the location question. In a development cohort of 103 clinical tests, 22 had no threshold at all; reporting them as located would have been the more confident output and the wrong one.</p>
    </div>
    <div style="margin-top:14px">${callout(`<b style="color:${L.strong}">No result carries a confidence percentage.</b> Nothing in Oxynet is calibrated against clinical outcomes, so a percentage would be a number without a meaning. Each answer is marked <span class="mono" style="font-size:11.5px">low</span> or <span class="mono" style="font-size:11.5px">normal</span> by stated rules instead, and <span class="mono" style="font-size:11.5px">quality</span> describes the recording.`)}</div>
`

  return page({ id: 'p16', body: rh('2.3 Ventilatory thresholds') + wide(main) + folio('16') })
}

// ------------------------------------------------------------------ p.17
export function oscillationLeft() {
  const e = api.eov
  const m = e.margin
  const main = `
    ${eyebrow(`Part Two ${SEP} 2.4 ${SEP} Worked example`)}
    ${h1(`Oscillation, measured rather than declared${betaChip()}`, 'max-width:580px;margin-bottom:14px')}
    ${stand('Conventionally reported as present or absent. What the engine returns is the answer with its reasons: what it looked for, how large a rhythm had to be, and whether the gases behind the answer can be trusted.', 'max-width:600px;margin-bottom:4px')}
    <div style="margin-top:10px">${figOscillation({ COMPACT: true })}</div>
    ${caption('Ventilation and end-tidal carbon dioxide through the exercise the analysis read. No episode was reported, so nothing is boxed and nothing graded.', 'max-width:620px;margin-bottom:8px')}
    <div>${figWavelet({ H: 194 })}</div>
    ${caption(`The same view the Oxynet application draws: the breathing layer of its oscillation map, brighter where the rhythm stands further above this recording’s own background, on one fixed scale from 1 to 50 times; hatching marks the record’s edges. Where it passes three times the background the API still reported no episode, because an episode must also be sustained and swing at least 15 per cent of ventilation unless carbon dioxide confirms it. The map is computed from the same trace, as the engine computes it.`, 'max-width:620px')}
    ${tiles([
      ['Grade', e.grade, 'nothing in the 25 to 140 s band'],
      ['Episodes', `${e.n_events}`, 'reported, so none graded'],
      ['Loop gain', m.loop_gain.toFixed(2), `at the ${m.period_s.toFixed(0)} s resonance`],
      ['Gas quality', e.gas_quality, 'the traces behind the answer'],
    ], 14)}`

  return page({ id: 'p17', body: rh('2.4 Oscillatory ventilation') + wide(main) + folio('17') })
}

// ------------------------------------------------------------------ p.18
export function oscillationRight() {
  const e = api.eov
  const a = e.answers
  const payload = `{
  "analysis": "eov",
  "status": "${e.status}",
  "findings": {
    "grade": "${e.grade}",
    "n_events": ${e.n_events},
    "burden": ${e.burden.toFixed(1)},
    "answers": {
      "oscillating": { "state": "${a.oscillating.state}" },
      "co2": { "state": "${a.co2.state}" },
      "loop": { "state": "${a.loop.state}" }
    },
    "margin": {
      "loop_gain": ${e.margin.loop_gain.toFixed(2)},
      "period_s": ${e.margin.period_s.toFixed(1)}
    },
    "gas_quality": "${e.gas_quality}"
  }
}`

  const main = `
    ${payloadHead('POST /v1/cpet/&#123;id&#125;/analyze', '&#123;"analyses": ["eov"]&#125;')}
    <div style="display:grid;grid-template-columns:300px 1fr;gap:26px;align-items:start">
      <div>${code(payload, { size: 10.5, width: 300 })}</div>
      <div>
        <h3>No, with the reasons</h3>
        <p style="font-size:13.5px;line-height:1.6;margin-bottom:9px">The engine looks for cycles between twenty-five and one hundred and forty seconds that stand at least three times above the recording’s own background, are sustained, and swing at least 15 per cent of ventilation unless carbon dioxide confirms them. None did here, and the response says so question by question instead of returning a bare negative.</p>
        <p style="font-size:13.5px;line-height:1.6;margin:0">A negative is only as good as the traces behind it, so the gases are checked too, and came back ${e.gas_quality}. The control loop is still described: ${a.loop.text}</p>
      </div>
    </div>
    <div style="margin-top:16px;border-left:2px solid ${WARN};padding-left:16px">
      <p style="font-family:${MONO};font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:${WARN};margin:0 0 8px">The caveat that travels with this</p>
      <p style="font-size:13.5px;line-height:1.6;color:${L.body};margin:0">Oscillation analysis is beta. It was developed on a single heart-failure cohort of 44 patients and has not been tested for transportability to a second population. It is offered for research use on that basis, and finding that second cohort is one of the collaborations sought in ${xref('4.4')}.</p>
    </div>`

  return page({ id: 'p18', body: rh('2.4 Oscillatory ventilation') + wide(main) + folio('18') })
}

// ------------------------------------------------------------------ p.19
export function substrateLeft() {
  const s = api.substrate
  const main = `
    ${eyebrow(`Part Two ${SEP} 2.5 ${SEP} Worked example`)}
    ${h1('Which fuel, at which intensity', 'max-width:560px;margin-bottom:14px')}
    ${stand('Fat and carbohydrate oxidation read from gas exchange by indirect calorimetry, so it runs on any test with oxygen uptake and carbon dioxide output, with or without an ergometer channel.', 'max-width:600px;margin-bottom:8px')}
    <div style="margin-top:18px">${figSubstrate()}</div>
    ${caption(`${COUNT[s.n_windows] ?? s.n_windows} ${s.window_s}-second windows from the reference recording, each one a measurement, not a fitted point. FATMAX at ${s.fatmax.pct_vo2peak} per cent of peak oxygen uptake is the turning point of a fitted cubic, not a measured sample. Beyond RER 1.0 the shaded region begins: there the exhaled carbon dioxide includes a non-metabolic part, the stoichiometry stops holding, and the fat figure is an upper bound that reads low and can read negative. Open markers are those bounds, drawn because hiding them would make the curve look better than the measurement is.${s.confidence?.level === 'low' ? ` The answer comes back marked low confidence: ${s.confidence.reasons.map((r) => r.message).join(' ')}` : ''}`, 'max-width:620px')}
    ${tiles([
      ['FATMAX', `${s.fatmax.pct_vo2peak} %`, 'of peak oxygen uptake'],
      ['Peak fat rate', `${s.fatmax.fat_g_min} g/min`, `${s.fatmax.pct_ee_fat} % of energy`],
      ['Windows', `${s.n_windows}`, `${s.window_s} s clock bins`],
      ['Bounds, not rates', `${s.windows.filter((w) => !w.fat_valid).length} of ${s.n_windows}`, 'windows above RER 1.0'],
    ])}`

  return page({ id: 'p19', body: rh('2.5 Substrate use and FATMAX') + wide(main) + folio('19') })
}

// ------------------------------------------------------------------ p.20
export function substrateRight() {
  const s = api.substrate
  const fm = s.fatmax
  const co = s.crossover
  const payload = `{
  "analysis": "substrate",
  "findings": {
    "fatmax": { "found": ${fm.found}, "pct_vo2peak": ${fm.pct_vo2peak},
                "fat_g_min": ${fm.fat_g_min}, "load": ${fm.load} },
    "crossover": { "found": ${co.found},
                   "pct_vo2peak": ${co.pct_vo2peak}, "load": ${co.load} },
    "efficiency": {
      "available": ${s.efficiency.available},
      "reason": "${wrapped(s.efficiency.reason, 40, 17)}"
    }
  },
  "confidence": { "level": "${s.confidence.level}", "reasons": [
    { "code": "${s.confidence.reasons[0]?.code ?? ''}", ... } ] }
}`

  const main = `
    ${payloadHead('POST /v1/cpet/&#123;id&#125;/analyze', '&#123;"analyses": ["substrate"]&#125;')}
    ${code(payload, { size: 11 })}
    <div style="margin-top:18px;padding-top:16px;border-top:1px solid ${L.line}">
      <h3>A crossover, and a refusal</h3>
      <p style="font-size:14px;line-height:1.6;margin-bottom:10px">The crossover came back at ${co.pct_vo2peak} per cent of peak oxygen uptake: below it fat supplied the larger share of the energy, above it carbohydrate did. Like FATMAX it is read off the windows of a ramp, so the caveat below applies to it too.</p>
      <p style="font-size:14px;line-height:1.6;margin:0">Gross efficiency was refused outright. It is mechanical work over metabolic energy and this export carries no work rate. Watts could be back-calculated from oxygen uptake, but only by assuming the efficiency the calculation is meant to measure, so the engine declines instead of returning a circular number.</p>
    </div>
    <div style="margin-top:14px">${callout(`One more caveat rides in the response and belongs in any report built on it: these windows are clock bins on a ramp, not steady-state stages. Nothing settled, so FATMAX reads high and is not comparable with a value from a graded test. Every window in the response is marked <span class="mono" style="font-size:11.5px">settled: false</span>, and the summary metric reports the same thing as <span class="mono" style="font-size:11.5px">steady_state</span>.`)}</div>
    <p class="cap" style="margin-top:12px">Method: fat and carbohydrate rates from Frayn (1983) and Jeukendrup and Wallis (2005), assuming negligible protein oxidation; energy at 9.75 and 4.18 kcal per gram. FATMAX is the peak of a cubic through the origin fitted after Achten and Jeukendrup, a fitted turning point that carries no confidence interval.</p>
    `

  return page({ id: 'p20', body: rh('2.5 Substrate use and FATMAX') + wide(main) + folio('20') })
}

export const PART_TWO = [
  technology, qualityLeft, qualityRight, thresholdsLeft, thresholdsRight,
  oscillationLeft, oscillationRight, substrateLeft, substrateRight,
]
