'use client'

import { Fragment, useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { DemoPlayerLazy } from '@/components/demo/demo-player-lazy'
import { GradientText } from '@/components/shared/gradient-text'
import {
  IconAgent,
  IconApi,
  IconBrowser,
  IconChevron,
  IconDesktop,
  IconManufacturer,
  IconPointer,
  IconServer,
} from '@/components/shared/icons'
import type { DemoScript } from '@/content/demos/types'

import { HASH_TO_DOOR, type DoorId } from './door-hashes'

export type { DoorId }

const APP_URL = 'https://app.oxynet.net'

/**
 * Where Oxynet goes in, drawn along the data's own path (founder, 2026-11-29).
 *
 * A test starts on the device, passes through the vendor software and often a
 * data system such as REDCap: that is the customer's ecosystem, inside their
 * network. Exporting a file takes the data out of the ecosystem but keeps it
 * in the network; uploading it takes it out of the network. The exported file
 * is therefore one point downstream, not the start of everything, and Oxynet is
 * meant to sit at any of these layers:
 *
 *   the device            Oxynet Runtime, live        later, joint work
 *   the ecosystem         Oxynet Runtime              one licence per organisation
 *   the network (file)    Oxynet Desktop              preview, for everyone
 *   online (file)         Oxynet Browser, API, MCP    production / available
 *
 * Oxynet Runtime is the /v1 API in one Linux container on the customer's own
 * servers, the same for every customer (founder, 2026-12-12: the name
 * everywhere a customer looks). Connecting it to their REDCap or their vendor's
 * software is work done with them, and real time on the device is later, so the
 * live door stays drawn as not a product.
 *
 * Every block that is Oxynet says so by name; the customer's own stages do
 * not. The four frames carry a faint tint each (the --zone-* tokens), and the
 * map is also the selector: choosing a door lights its rails and swaps the
 * panel underneath to that door's copy and its demo, or its facts where there
 * is no demo. A door that is not a product today is drawn as such: a dotted
 * rail with no traffic and a Later badge. Who each door is for is said in the
 * section's intro and on each door, not with a role picker (founder,
 * 2026-11-29). pyoxynet is deliberately not a door: it runs the open research
 * models, not this engine, so the section points at it underneath.
 */

type Cta = { label: string; href: string; external?: boolean; primary?: boolean }
type Tag = 'preview' | 'later'

type Door = {
  id: DoorId
  label: string
  endpoint?: string
  tag?: Tag
  who: string
  Icon: (p: { className?: string }) => JSX.Element
  /** False for a door that is not a product today: no traffic on its rails. */
  live: boolean
  headline: ReactNode
  body: string[]
  steps?: string[]
  extra?: ReactNode
  note?: string
  /** Shown where the demo would be, for a door that has none. */
  product?: string
  facts?: [string, string][]
  ctas: Cta[]
}

const TAG_LABEL: Record<Tag, string> = { preview: 'Preview', later: 'Later' }

const TAG_CLASS: Record<Tag, string> = {
  preview: 'text-sky-500 border-sky-500/40 bg-sky-500/10',
  later: 'text-ink-subtle border-dashed border-ink-faint/60',
}

function TagBadge({ tag }: { tag: Tag }) {
  return (
    <span
      className={`inline-flex items-center rounded border px-1.5 py-px font-mono text-[9px] uppercase tracking-[0.12em] whitespace-nowrap ${TAG_CLASS[tag]}`}
    >
      {TAG_LABEL[tag]}
    </span>
  )
}

/** Pre-filled mail links, handed in by the server component so the module that
 * builds them (and the data it imports) stays out of the client bundle. */
export type DoorLinks = { desktop: string; runtime: string; partnership: string }

function makeDoors(formats: number, links: DoorLinks): Door[] {
  return [
    {
      // Real time on the device is later (founder, 2026-12-12): joint work, never drawn or
      // described as available.
      id: 'live',
      label: 'Oxynet Runtime',
      tag: 'later',
      who: 'Live, on the device',
      Icon: IconManufacturer,
      live: false,
      headline: (
        <>
          Interpretation <GradientText>while the test runs.</GradientText>
        </>
      ),
      body: [
        'Live, Oxynet Runtime would run on the device or on the computer the cart reports to, and read the breaths as they arrive, so the analysis is there during the test rather than after an export. It would be built with the manufacturer for that device, its data stream and its software, and stay inside them.',
        'It is not available today: it is later work, done with the manufacturer and discussed with you. Live thresholds need models that read a test as it runs, and that work is in research now.',
      ],
      product: 'Oxynet Runtime, live',
      facts: [
        ['Status', 'Later, joint work with the manufacturer'],
        ['Where', 'The cart, or the computer it reports to'],
        ['Reads', 'The breaths as they arrive'],
        ['Live thresholds', 'Research'],
        ['Today', 'Oxynet Runtime on your own servers, after the test'],
      ],
      ctas: [
        { label: 'Discuss an integration', href: links.partnership, primary: true },
        { label: 'Deployment options', href: '/developers/partners#deployment' },
      ],
    },
    {
      // The facts are oxynet-runtime's deployment guide's (docs/deployment.md, its customer
      // sections). The licence check is said in full on /runtime: the three things it sends.
      id: 'runtime',
      label: 'Oxynet Runtime',
      endpoint: '/v1',
      who: 'On your own servers',
      Icon: IconServer,
      live: true,
      headline: (
        <>
          The same API, <GradientText>on your own servers.</GradientText>
        </>
      ),
      body: [
        'Oxynet Runtime is the Oxynet API in one Linux container that you run on your own servers or with your health-data host. Your software changes the address and the key, and nothing else, and gets the same answers as from app.oxynet.net.',
        'Recordings and results stay on your platform. The one connection out is a daily licence check, which carries the licence, an id for the container and how many analyses ran: no file, value or result. Connecting it to your REDCap or your vendor software is work we do with you.',
      ],
      steps: [
        'Ask for a licence: one per organisation, for all of your containers.',
        'Deploy the release on your platform and set the licence.',
        'Point your software at your own address, with the licence as its key.',
      ],
      note: 'Research software, not a medical device: it gives measurements, not a diagnosis.',
      product: 'Oxynet Runtime',
      facts: [
        ['Runs on', 'Scalingo, Heroku, AWS, Kubernetes, or your own servers with Docker'],
        ['Answers', 'The same /v1 requests as app.oxynet.net'],
        ['Keeps', 'Recordings and results, on your platform'],
        ['Sends out', 'A daily licence check: no file, value or result'],
        ['Licence', 'One per organisation, issued by Oxynet'],
      ],
      ctas: [
        { label: 'Ask for a licence', href: links.runtime, primary: true },
        { label: 'What it needs, and what leaves your servers', href: '/runtime' },
      ],
    },
    {
      id: 'desktop',
      label: 'Oxynet Desktop',
      tag: 'preview',
      who: 'For everyone, on your own computer',
      Icon: IconDesktop,
      live: true,
      headline: (
        <>
          Your exported files, <GradientText>on your own computer.</GradientText>
        </>
      ),
      body: [
        'Once a test is exported, Oxynet Desktop reads the file on a computer inside your network: the ventilatory thresholds, substrate use and FATMAX, and the oscillation analysis, for one file or a whole folder into one table. It makes no network connection, at install or ever.',
        'It is for everyone: one licence per computer, issued by hand while the application is in preview, installed by the person who will use it. If your IT department installs software for you, ask us: there is an installer made for them. Desktop and Runtime share one engine, so a lab can start on its exported files and add Oxynet Runtime on its own servers later.',
      ],
      steps: [
        'Install it on Windows 10 or 11, or on a Mac with Apple Silicon.',
        'Send us the code the application shows, and we reply with a licence file.',
        'Open an export or a folder. The results stay on the computer and export to Excel or CSV.',
      ],
      note: 'Research software in preview: it gives measurements, not a diagnosis. Oscillation analysis is beta, developed on one heart-failure cohort with transportability untested. Every result names the model and version that produced it.',
      product: 'Oxynet Desktop',
      facts: [
        ['Runs on', 'Windows 10 or 11 (64-bit), and Macs with Apple Silicon'],
        ['Reads', 'Exported files, one at a time or a whole folder'],
        ['Network', 'None. Nothing leaves the computer through it'],
        ['Licence', 'One per computer, issued by hand'],
        ['For IT', 'An MSI installer, on request'],
      ],
      ctas: [{ label: 'Ask for a licence', href: links.desktop, primary: true }],
    },
    {
      id: 'browser',
      label: 'Oxynet Browser',
      endpoint: 'app.oxynet.net',
      who: 'For physiologists, labs and students',
      Icon: IconBrowser,
      live: true,
      headline: (
        <>
          Drop the file in. <GradientText>Read the physiology out.</GradientText>
        </>
      ),
      body: [
        'Reduce variability across readers and sessions. The app reads your metabolimeter export as exported and returns the same structured measurements every time, with no change to how you capture data and nothing to install.',
        `Free inferences in the browser. Cortex, COSMED, MetaSoft and more. The uploaded file is parsed and discarded, and nothing is kept beyond your session.`,
      ],
      steps: [
        'Upload the file your system already exports, in whatever format it writes.',
        'Oxynet processes the signals and detects ventilatory thresholds automatically.',
        'Receive structured outputs (intensity domains, VT1, VT2) ready for expert review.',
      ],
      ctas: [{ label: 'Open app.oxynet.net', href: APP_URL, external: true, primary: true }],
    },
    {
      id: 'api',
      label: 'Oxynet API',
      endpoint: '/v1/cpet',
      who: 'For software, pipelines and cohorts',
      Icon: IconApi,
      live: true,
      headline: (
        <>
          A physiology engine <GradientText>behind your system.</GradientText>
        </>
      ),
      body: [
        'Call Oxynet from the software you already ship. Send the recording, receive structured measurements, display them in your own interface. Your product, your reporting, our physiology.',
        `Upload the vendor file exactly as exported and work with the handle you get back. ${formats} export formats are detected automatically, so nothing upstream has to normalise units or columns first.`,
        'One key covers the API and MCP, and online every way in answers with the same method: the one with the best measured record on that kind of test.',
      ],
      steps: [
        'Integrate the Oxynet API into your existing CPET software or device platform.',
        'Send CPET data via standard API calls, with no change to your data capture pipeline.',
        'Receive standardised interpretation outputs and display them within your software.',
      ],
      extra: (
        <p className="text-ink-subtle text-sm leading-relaxed">
          Every endpoint, parameter and response shape is published as{' '}
          <a
            href={`${APP_URL}/v1/openapi.json`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[13px] text-ink-strong hover:text-accent underline underline-offset-2"
          >
            OpenAPI 3.0
          </a>
          , importable into a client generator, a custom GPT action or an integration platform.
        </p>
      ),
      ctas: [
        { label: 'Read the API docs', href: `${APP_URL}/docs`, external: true, primary: true },
        { label: 'Developer hub', href: '/developers' },
        { label: 'See the integration', href: '/integration' },
      ],
    },
    {
      id: 'mcp',
      label: 'Oxynet MCP',
      endpoint: '/oxynet-mcp',
      who: 'For AI assistants and agents',
      Icon: IconAgent,
      live: true,
      headline: (
        <>
          Not the model&apos;s opinion. <GradientText>Oxynet&apos;s measurement.</GradientText>
        </>
      ),
      body: [
        'If you want your agentic system to rely on validated models rather than on a plausible sentence, connect your provider to the Oxynet MCP server and ask it to analyse the test with Oxynet capabilities. It works with Claude, Gemini CLI and any MCP client, and the signals never travel through the conversation.',
        'A language model asked to read a cardiopulmonary exercise test will happily estimate a threshold from the trace. Told to use Oxynet, it stops estimating and starts calling: the assistant routes the question and explains the answer, and the physiology is decided by models trained on expert-labelled tests.',
      ],
      extra: (
        <div className="rounded-xl border border-hairline bg-black/30 p-5 font-mono text-[12.5px] leading-relaxed overflow-x-auto">
          <p className="text-ink-faint mb-3"># any MCP client, one line</p>
          <p className="text-ink-strong whitespace-nowrap">
            <span className="text-accent">claude mcp add</span> --transport http oxynet \
          </p>
          <p className="text-ink-strong pl-4 whitespace-nowrap">
            {APP_URL}/oxynet-mcp --header{' '}
            <span className="text-ink-subtle">&quot;X-API-Key: ...&quot;</span>
          </p>
          <p className="text-ink-faint mt-4 mb-1"># then, for a whole cohort</p>
          <p className="text-ink-body">
            &quot;analyse every CPET in this folder and tell me which ones show oscillatory
            ventilation&quot;
          </p>
        </div>
      ),
      note: 'No result carries a numeric confidence, and an assistant should not invent one: an answer is marked low or normal by stated rules, with the reason. Oscillatory ventilation is beta, developed on one heart-failure cohort with transportability untested. Where a recording cannot support an analysis, the server says so and says why: that refusal is the correct thing to report. The integration guide is also served as plain text at /llms.txt, so an agent can read it in one request.',
      ctas: [
        { label: 'Connect an assistant', href: '/developers/mcp', primary: true },
        { label: 'Open the demo on its own page', href: '/demo' },
      ],
    },
  ]
}

// ── The map ──────────────────────────────────────────────────────────────────
// Everything is placed in one 1000 x 392 frame. The SVG rails and boundaries
// use it as their viewBox and the HTML nodes are positioned in percentages of
// it, and the box holding both keeps the same ratio, so a rail always meets
// its node. The data runs left to right along Y; Oxynet hangs below each layer
// of the network at DOOR_Y, and the online doors stand in a column at the right.

const W = 1000
const H = 392
const Y = 171
const DOOR_Y = 305
const DOOR_H = 28

/** A frame's tint, from the --zone-* tokens, which flip with the theme. */
type Zone = 'device' | 'ecosystem' | 'network' | 'online'
const zone = (z: Zone, alpha?: number) =>
  alpha === undefined ? `rgb(var(--zone-${z}))` : `rgb(var(--zone-${z}) / ${alpha})`

type Box = { x0: number; y0: number; x1: number; y1: number; label: string; zone: Zone; dash?: string }
const NETWORK: Box = { x0: 6, y0: 8, x1: 724, y1: 384, label: 'Your network', zone: 'network' }
const ECOSYSTEM: Box = { x0: 18, y0: 52, x1: 494, y1: 370, label: 'Your ecosystem', zone: 'ecosystem', dash: '6 5' }
const DEVICE: Box = { x0: 34, y0: 96, x1: 206, y1: 356, label: 'The device', zone: 'device', dash: '2 4' }
const ONLINE: Box = { x0: 738, y0: 8, x1: 994, y1: 384, label: 'Online', zone: 'online' }
const BOXES = [NETWORK, ECOSYSTEM, DEVICE, ONLINE]

const STAGES = [
  { id: 'cart', label: 'Metabolic cart', sub: 'breaths, as they happen', x: 120, w: 124 },
  { id: 'vendor', label: 'Vendor software', sub: 'acquisition, reports', x: 280, w: 116 },
  { id: 'system', label: 'Data system', sub: 'REDCap and the like', x: 410, w: 116 },
  { id: 'file', label: 'Exported file', sub: 'CSV, XLSX, XML and more', x: 592, w: 144 },
] as const
type StageId = (typeof STAGES)[number]['id']
const stage = (id: StageId) => STAGES.find((s) => s.id === id)!
const right = (s: { x: number; w: number }) => s.x + s.w / 2
const left = (s: { x: number; w: number }) => s.x - s.w / 2

type Below = 'live' | 'runtime' | 'desktop'
type Online = 'browser' | 'api' | 'mcp'
const BELOW_IDS: Below[] = ['live', 'runtime', 'desktop']
const ONLINE_IDS: Online[] = ['browser', 'api', 'mcp']

/** The doors under the network's layers: centre and width, all at DOOR_Y. */
const BELOW: Record<Below, { x: number; w: number }> = {
  live: { x: 120, w: 160 },
  runtime: { x: 345, w: 230 },
  desktop: { x: 592, w: 180 },
}
/** The online doors: one column in the online box, the upload fanning into it.
 * The column is as wide as the frame allows, and the first row sits low enough
 * to leave room for the frame's two-line data rule above it. */
const ONLINE_DOOR = { x: 866, w: 228 }
const ONLINE_ROW: Record<Online, number> = { browser: 100, api: Y, mcp: 246 }
const FORK = 731
const R = 14

const SEGMENTS = [
  `M${right(stage('cart'))} ${Y} H${left(stage('vendor'))}`,
  `M${right(stage('vendor'))} ${Y} H${left(stage('system'))}`,
  `M${right(stage('system'))} ${Y} H${left(stage('file'))}`,
]

function upload(y: number) {
  const from = right(stage('file'))
  const to = ONLINE_DOOR.x - ONLINE_DOOR.w / 2
  if (y === Y) return `M${from} ${Y} H${to}`
  const d = y < Y ? -1 : 1
  return `M${from} ${Y} H${FORK - R} Q${FORK} ${Y} ${FORK} ${Y + d * R} V${y - d * R} Q${FORK} ${y} ${FORK + R} ${y} H${to}`
}

const down = (x: number, from: number, to: number) => `M${x} ${from} V${to}`
const STAGE_BOTTOM = Y + 28
const DOOR_TOP = DOOR_Y - DOOR_H

/** Rails from the data's layer down to each door below it. */
const INTO: Record<Below, string[]> = {
  live: [down(stage('cart').x, STAGE_BOTTOM, DOOR_TOP)],
  runtime: [down(stage('vendor').x, STAGE_BOTTOM, DOOR_TOP), down(stage('system').x, STAGE_BOTTOM, DOOR_TOP)],
  desktop: [down(stage('file').x, STAGE_BOTTOM, DOOR_TOP)],
}

const pctX = (x: number) => `${(x / W) * 100}%`
const pctY = (y: number) => `${(y / H) * 100}%`

function Rail({ d, lit, live }: { d: string; lit: boolean; live: boolean }) {
  if (!live) {
    // Not a product today: a dotted line, no track and no traffic.
    return (
      <path
        d={d}
        fill="none"
        strokeWidth={1.6}
        strokeDasharray="1.5 7"
        strokeLinecap="round"
        className={`transition-colors duration-300 ${lit ? 'stroke-accent' : 'stroke-ink-faint/70'}`}
      />
    )
  }
  return (
    <g>
      <path
        d={d}
        fill="none"
        strokeWidth={8}
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-colors duration-300 ${lit ? 'stroke-accent/20' : 'stroke-hairline'}`}
      />
      <path
        d={d}
        fill="none"
        strokeWidth={1.6}
        strokeDasharray="4 12"
        strokeLinecap="round"
        className={`motion-safe:animate-rail-dash transition-colors duration-300 ${
          lit ? 'stroke-accent' : 'stroke-ink-faint/70'
        }`}
      />
    </g>
  )
}

/** A dot riding a rail. Negative `begin` so it is mid-journey on first paint. */
function Packet({ path, dur, begin, lit }: { path: string; dur: number; begin: number; lit: boolean }) {
  return (
    <circle r={4} className={`motion-reduce:hidden ${lit ? 'fill-accent' : 'fill-ink-faint'}`}>
      <animateMotion dur={`${dur}s`} begin={`${-begin}s`} repeatCount="indefinite" path={path} />
    </circle>
  )
}

/** A frame: a faint fill of its zone's hue and a line of the same hue. The
 * frames nest, so the fills add up and the device reads as the deepest. */
function Boundary({ box }: { box: Box }) {
  return (
    <rect
      x={box.x0}
      y={box.y0}
      width={box.x1 - box.x0}
      height={box.y1 - box.y0}
      rx={16}
      strokeWidth={1}
      strokeDasharray={box.dash}
      style={{ fill: zone(box.zone, 0.045), stroke: zone(box.zone, 0.45) }}
    />
  )
}

function Pill({ x, children }: { x: number; children: ReactNode }) {
  return (
    <span
      className="absolute -translate-x-1/2 -translate-y-1/2 rounded-full border border-hairline bg-background px-2 py-0.5 font-mono text-[10px] text-ink-subtle whitespace-nowrap"
      style={{ left: pctX(x), top: pctY(Y) }}
    >
      {children}
    </span>
  )
}

/** A frame's name, and under it what its data rule means for the visitor. */
function ZoneLabel({ z, children, rule }: { z: Zone; children: ReactNode; rule?: string }) {
  return (
    <div>
      <p
        className="font-mono text-[10px] font-medium uppercase tracking-[0.18em] whitespace-nowrap"
        style={{ color: zone(z) }}
      >
        {children}
      </p>
      {rule && <p className="mt-0.5 text-[11px] leading-snug text-ink-subtle">{rule}</p>}
    </div>
  )
}

function StageNode({ label, sub }: { label: string; sub: string }) {
  return (
    <div className="rounded-xl border border-hairline bg-background px-2.5 py-2 text-center">
      <p className="text-[12px] font-semibold leading-tight text-ink-strong">{label}</p>
      <p className="mt-0.5 text-[10px] leading-tight text-ink-subtle">{sub}</p>
    </div>
  )
}

/**
 * A door is a button and has to look like one (founder, 2026-11-29: visitors
 * did not see that the blocks open). Three cues: a chevron that points right
 * on a closed door and turns down, to the panel, on the open one; a lift and an
 * accent edge on hover; and, until the visitor first touches a door, a soft
 * highlight that walks along the doors in the data's order (`hint`).
 */
function DoorButton({
  door,
  active,
  hint,
  onSelect,
  onEngage,
  idPrefix,
}: {
  door: Door
  active: boolean
  hint: boolean
  onSelect: () => void
  onEngage: () => void
  idPrefix: string
}) {
  return (
    <button
      type="button"
      id={`${idPrefix}-${door.id}`}
      aria-pressed={active}
      aria-controls="door-panel"
      onClick={onSelect}
      onPointerEnter={onEngage}
      onFocus={onEngage}
      className={[
        'group w-full cursor-pointer text-left rounded-2xl border px-3 py-3 transition-all duration-300 ease-out',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
        active
          ? 'glass border-accent/50 shadow-[0_0_40px_-18px_rgb(var(--accent-rgb)/0.6)]'
          : [
              door.live ? '' : 'border-dashed',
              hint
                ? '-translate-y-0.5 border-accent/45 bg-background shadow-[0_8px_28px_-14px_rgb(var(--accent-rgb)/0.55)]'
                : 'border-hairline bg-background/80',
              'hover:-translate-y-0.5 hover:border-accent/45 hover:bg-background hover:shadow-[0_8px_28px_-14px_rgb(var(--accent-rgb)/0.55)]',
            ].join(' '),
      ].join(' ')}
    >
      <span className="flex items-center gap-2.5">
        <door.Icon
          className={`w-5 h-5 flex-shrink-0 transition-colors duration-300 ${
            active || hint ? 'text-accent' : 'text-ink-subtle group-hover:text-accent'
          }`}
        />
        <span className="min-w-0 flex-1">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
            <span className="text-sm font-semibold text-foreground">{door.label}</span>
            {door.tag ? (
              <TagBadge tag={door.tag} />
            ) : (
              <span className="truncate font-mono text-[10px] text-ink-faint">{door.endpoint}</span>
            )}
          </span>
          <span className="block text-[11px] leading-snug text-ink-subtle">{door.who}</span>
        </span>
        <IconChevron
          className={`w-4 h-4 flex-shrink-0 transition-all duration-300 ease-out ${
            active
              ? 'rotate-90 text-accent'
              : hint
                ? 'translate-x-0.5 text-accent'
                : 'text-ink-faint group-hover:translate-x-0.5 group-hover:text-accent'
          }`}
        />
      </span>
    </button>
  )
}

type MapProps = {
  doors: Door[]
  active: DoorId
  hint: DoorId | null
  /** What each frame's data rule means, ordered strictest first. */
  rules: Record<Zone, string>
  onSelect: (id: DoorId) => void
  onEngage: () => void
}

/** Wide screens (xl and up, where the container is at its full 1152px and every
 * door fits on its row): the data's path left to right, Oxynet below each layer. */
function FlowMap({
  doors,
  active,
  hint,
  rules,
  onSelect,
  onEngage,
}: MapProps) {
  const byId = Object.fromEntries(doors.map((d) => [d.id, d])) as Record<DoorId, Door>
  return (
    <div className="hidden xl:block">
      <div className="relative" style={{ aspectRatio: `${W} / ${H}` }}>
        <svg viewBox={`0 0 ${W} ${H}`} className="absolute inset-0 h-full w-full" aria-hidden="true">
          {BOXES.map((b) => (
            <Boundary key={b.label} box={b} />
          ))}

          {/* The data's own path: the device, the ecosystem, the export. */}
          {SEGMENTS.map((d) => (
            <Rail key={d} d={d} lit={false} live />
          ))}
          {SEGMENTS.map((d, i) => (
            <Packet key={`p-${d}`} path={d} dur={1.4} begin={i * 0.45} lit={false} />
          ))}

          {/* Uploading the export: the online doors. */}
          {ONLINE_IDS.map((id) => (
            <Rail key={id} d={upload(ONLINE_ROW[id])} lit={id === active} live />
          ))}
          {ONLINE_IDS.map((id, i) => (
            <Packet key={`u-${id}`} path={upload(ONLINE_ROW[id])} dur={1.8} begin={i * 0.5} lit={id === active} />
          ))}

          {/* Oxynet below each layer inside the network. */}
          {BELOW_IDS.map((id) =>
            INTO[id].map((d) => <Rail key={d} d={d} lit={id === active} live={byId[id].live} />),
          )}
          {INTO.desktop.map((d) => (
            <Packet key={`i-${d}`} path={d} dur={1.2} begin={0} lit={active === 'desktop'} />
          ))}
        </svg>

        {BOXES.map((b) => (
          <div
            key={b.label}
            className="absolute"
            style={{ left: pctX(b.x0 + 12), top: pctY(b.y0 + 10), maxWidth: pctX(b.x1 - b.x0 - 24) }}
          >
            <ZoneLabel z={b.zone} rule={rules[b.zone]}>
              {b.label}
            </ZoneLabel>
          </div>
        ))}

        {STAGES.map((s) => (
          <div key={s.id} className="absolute -translate-y-1/2" style={{ left: pctX(left(s)), width: pctX(s.w), top: pctY(Y) }}>
            <StageNode label={s.label} sub={s.sub} />
          </div>
        ))}

        <Pill x={(right(stage('system')) + left(stage('file'))) / 2}>export</Pill>
        <Pill x={(right(stage('file')) + FORK - R) / 2}>upload</Pill>

        <div role="group" aria-label="Where Oxynet goes in">
          {BELOW_IDS.map((id) => (
            <div
              key={id}
              className="absolute -translate-y-1/2"
              style={{ left: pctX(BELOW[id].x - BELOW[id].w / 2), width: pctX(BELOW[id].w), top: pctY(DOOR_Y) }}
            >
              <DoorButton
                door={byId[id]}
                active={id === active}
                hint={id === hint}
                onSelect={() => onSelect(id)}
                onEngage={onEngage}
                idPrefix="door-tab"
              />
            </div>
          ))}
          {ONLINE_IDS.map((id) => (
            <div
              key={id}
              className="absolute -translate-y-1/2"
              style={{
                left: pctX(ONLINE_DOOR.x - ONLINE_DOOR.w / 2),
                width: pctX(ONLINE_DOOR.w),
                top: pctY(ONLINE_ROW[id]),
              }}
            >
              <DoorButton
                door={byId[id]}
                active={id === active}
                hint={id === hint}
                onSelect={() => onSelect(id)}
                onEngage={onEngage}
                idPrefix="door-tab"
              />
            </div>
          ))}
        </div>
      </div>
      <p className="mt-4 text-center text-xs text-ink-subtle">Strictest data rules on the left.</p>
    </div>
  )
}

function VerticalRail({ label }: { label: string }) {
  return (
    <div className="relative mx-auto h-10 w-2 rounded-full bg-hairline">
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-hairline bg-background px-2.5 py-0.5 font-mono text-[10px] text-ink-subtle whitespace-nowrap">
        {label}
      </span>
    </div>
  )
}

/** Narrow screens: the same path, top to bottom, one card per layer. */
const LAYERS: { label: string; zone: Zone; stages: string[]; doors: DoorId[]; next?: string }[] = [
  { label: 'The device', zone: 'device', stages: ['Metabolic cart'], doors: ['live'], next: 'breaths' },
  { label: 'Your ecosystem', zone: 'ecosystem', stages: ['Vendor software', 'Data system'], doors: ['runtime'], next: 'export' },
  { label: 'Your network', zone: 'network', stages: ['Exported file'], doors: ['desktop'], next: 'upload' },
  { label: 'Online', zone: 'online', stages: [], doors: ONLINE_IDS },
]

function FlowStack({
  doors,
  active,
  hint,
  rules,
  onSelect,
  onEngage,
}: MapProps) {
  const byId = Object.fromEntries(doors.map((d) => [d.id, d])) as Record<DoorId, Door>
  return (
    <div className="mx-auto max-w-sm md:max-w-lg xl:hidden">
      <p className="mb-3 text-center text-xs text-ink-subtle">Strictest data rules at the top.</p>
      {LAYERS.map((layer) => (
        <Fragment key={layer.label}>
          <div
            className="rounded-2xl border p-3"
            style={{ backgroundColor: zone(layer.zone, 0.06), borderColor: zone(layer.zone, 0.45) }}
          >
            <div className="px-1">
              <ZoneLabel z={layer.zone} rule={rules[layer.zone]}>
                {layer.label}
              </ZoneLabel>
            </div>
            {layer.stages.length > 0 && (
              <div className="mt-2 flex flex-wrap gap-1.5 px-1">
                {layer.stages.map((s) => (
                  <span key={s} className="rounded-md border border-hairline bg-surface px-1.5 py-0.5 text-[11px] text-ink-body">
                    {s}
                  </span>
                ))}
              </div>
            )}
            <div role="group" aria-label={`Oxynet in ${layer.label.toLowerCase()}`} className="mt-3 grid gap-2.5">
              {layer.doors.map((id) => (
                <DoorButton
                  key={id}
                  door={byId[id]}
                  active={id === active}
                  hint={id === hint}
                  onSelect={() => onSelect(id)}
                  onEngage={onEngage}
                  idPrefix="door-tab-m"
                />
              ))}
            </div>
          </div>
          {layer.next && <VerticalRail label={layer.next} />}
        </Fragment>
      ))}
    </div>
  )
}

/** In place of a demo, for a door that has none: what it is, in a few rows. */
function FactsCard({ door }: { door: Door }) {
  return (
    <div className="mx-auto w-full max-w-[34rem] glass rounded-2xl border border-hairline p-6">
      <div className="mb-4 flex items-center gap-3">
        <door.Icon className="w-6 h-6 text-accent" />
        <span className="text-base font-semibold text-foreground">{door.product}</span>
        {door.tag && <TagBadge tag={door.tag} />}
      </div>
      <dl className="divide-y divide-hairline">
        {door.facts?.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[9.5rem_1fr] gap-4 py-3">
            <dt className="pt-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-ink-faint">{k}</dt>
            <dd className="text-sm leading-relaxed text-ink-body">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  )
}


/** The order the invitation walks the doors in: the data's own. */
const SWEEP: DoorId[] = ['live', 'runtime', 'desktop', 'browser', 'api', 'mcp']
const SWEEP_MS = 1100
const SWEEP_ROUNDS = 2

/**
 * Until the visitor touches a door, a highlight walks along the closed doors,
 * one at a time, while the map is on screen: twice round, then it rests. It is
 * the section's one moment of motion that asks for something, and it stops for
 * good at the first hover, focus or click, and never runs for a reader who
 * asked for reduced motion.
 */
function useInvitation(target: RefObject<HTMLElement>, active: DoorId, engaged: boolean) {
  const [hint, setHint] = useState<DoorId | null>(null)
  useEffect(() => {
    setHint(null)
    const el = target.current
    if (engaged || !el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const order = SWEEP.filter((id) => id !== active)
    let step = 0
    let timer: number | undefined
    const stop = () => {
      window.clearInterval(timer)
      timer = undefined
      setHint(null)
    }
    const start = () => {
      if (timer !== undefined || step >= order.length * SWEEP_ROUNDS) return
      timer = window.setInterval(() => {
        if (step >= order.length * SWEEP_ROUNDS) return stop()
        setHint(order[step % order.length])
        step += 1
      }, SWEEP_MS)
    }
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? start() : stop()), {
      threshold: 0.35,
    })
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [target, active, engaged])
  return hint
}


export function DoorsExplorer({
  scripts,
  formats,
  retentionHours,
  links,
}: {
  scripts: Partial<Record<DoorId, DemoScript>>
  formats: number
  retentionHours: number
  links: DoorLinks
}) {
  const doors = makeDoors(formats, links)
  const [active, setActive] = useState<DoorId>('browser')

  useEffect(() => {
    const fromHash = () => {
      const door = HASH_TO_DOOR[window.location.hash.slice(1)]
      if (door) setActive(door)
    }
    fromHash()
    window.addEventListener('hashchange', fromHash)
    return () => window.removeEventListener('hashchange', fromHash)
  }, [])

  const mapRef = useRef<HTMLDivElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const [engaged, setEngaged] = useState(false)
  const hint = useInvitation(mapRef, active, engaged)
  const engage = () => setEngaged(true)

  // On a narrow screen the panel sits under the whole stack, so a tap would
  // seem to do nothing: bring the panel up when it is out of sight. Wide
  // screens show the top of the panel under the map already.
  const choose = (id: DoorId) => {
    setActive(id)
    setEngaged(true)
    if (window.matchMedia('(min-width: 1280px)').matches) return
    requestAnimationFrame(() => {
      const top = panelRef.current?.getBoundingClientRect().top
      if (top === undefined || top < window.innerHeight - 120) return
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      window.scrollTo({ top: window.scrollY + top - 88, behavior: reduce ? 'auto' : 'smooth' })
    })
  }

  const door = doors.find((d) => d.id === active)!
  const script = scripts[door.id]
  // The ecosystem's rule names what stays rather than "nothing": Oxynet Runtime, its door, makes
  // one connection out, the daily licence check, which carries no recording and no result.
  const rules: Record<Zone, string> = {
    device: 'Nothing leaves the cart.',
    ecosystem: 'No recording or result leaves your systems.',
    network: 'The file leaves your systems, not your network.',
    online: `The file leaves your network. The parsed record is deleted after ${retentionHours} hours.`,
  }
  const mapProps = { doors, active, hint, rules, onSelect: choose, onEngage: engage }

  return (
    <>
      <p className="mb-8 flex items-center justify-center gap-2 text-sm text-ink-body">
        <IconPointer className="w-4 h-4 text-accent" />
        Choose any Oxynet block to see what it does.
      </p>
      <div ref={mapRef}>
        <FlowMap {...mapProps} />
        <FlowStack {...mapProps} />
      </div>

      <span id="agents" className="block scroll-mt-24" aria-hidden="true" />
      <span id="agent-demo" className="block scroll-mt-24" aria-hidden="true" />

      <div
        ref={panelRef}
        id="door-panel"
        role="region"
        aria-label={door.label}
        className="mt-14 grid gap-10 lg:mt-16 lg:grid-cols-[1fr_34rem] lg:items-start lg:gap-16"
      >
        <div key={`copy-${door.id}`} className="animate-fade-in">
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent mb-4">
            {door.label} · {door.who.replace(/^For /, 'for ')}
          </p>
          <h3 className="text-2xl sm:text-3xl font-bold tracking-tight leading-[1.2]">{door.headline}</h3>
          <div className="mt-5 space-y-4">
            {door.body.map((p) => (
              <p key={p} className="text-ink-body text-base leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          {door.steps && (
            <ol className="mt-6 space-y-3">
              {door.steps.map((step, i) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex-shrink-0 w-6 h-6 rounded-full border border-accent/40 text-accent text-xs font-mono flex items-center justify-center mt-0.5">
                    {i + 1}
                  </span>
                  <span className="text-ink-body text-sm leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          )}

          {door.extra && <div className="mt-6">{door.extra}</div>}
          {door.note && <p className="mt-5 text-ink-faint text-xs leading-relaxed">{door.note}</p>}

          <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
            {door.ctas.map((cta) =>
              cta.primary ? (
                <a
                  key={cta.label}
                  href={cta.href}
                  target={cta.external ? '_blank' : undefined}
                  rel={cta.external ? 'noopener noreferrer' : undefined}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black hover:bg-accent/85 transition-colors"
                >
                  {cta.label} <span aria-hidden="true">→</span>
                </a>
              ) : (
                <a
                  key={cta.label}
                  href={cta.href}
                  target={cta.external ? '_blank' : undefined}
                  rel={cta.external ? 'noopener noreferrer' : undefined}
                  className="text-sm font-medium text-accent hover:underline underline-offset-2"
                >
                  {cta.label} →
                </a>
              ),
            )}
          </div>
        </div>

        {/* Keyed by door, so switching starts the new demo from its first
            event instead of resuming another door's timeline. The prefixes
            matter: the copy beside it is keyed by door too, and siblings
            sharing a key leave the previous door's copy on screen. A door
            with no demo shows its facts instead. */}
        {script ? (
          <DemoPlayerLazy key={`demo-${door.id}`} script={script} className="mx-auto w-full max-w-[34rem]" />
        ) : (
          <FactsCard key={`facts-${door.id}`} door={door} />
        )}
      </div>
    </>
  )
}
