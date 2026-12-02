/**
 * The evidence behind Oxynet, in one place: the landing page's trust section
 * summarises it and /research states it in full, so the two cannot drift.
 *
 * Aligned with Part Four of the PDF manual, which uses the same three maturity
 * states. Moved here from the old validation section (2026-11-30) when the
 * landing page was rebuilt around visitor needs (`docs/claude/landing.md`).
 *
 * The four-criteria promotion gate that stood here was removed on 2026-12-02:
 * not every version the service runs was promoted through it, and the models
 * are now described generically (founder, 2026-12-02: "this is evolving
 * rapidly").
 */

export type MaturityTone = 'accent' | 'muted' | 'warn'

export const MATURITY: { state: string; tone: MaturityTone; body: string }[] = [
  {
    state: 'Production',
    tone: 'accent',
    body: 'Answering on the live API, with every model measured against expert labels before the router relies on it. Threshold detection carries the longest record.',
  },
  {
    state: 'Available',
    tone: 'muted',
    body: 'Shipped and usable: the API, the MCP endpoint, the schema, the package and Oxynet Desktop (preview).',
  },
  {
    state: 'Research',
    tone: 'warn',
    body: 'Running, and not yet shown to transport. Oscillation analysis sits here, developed on a single heart-failure cohort.',
  },
]

export const NOT: string[] = [
  'Not a medical device. No CE mark, no FDA clearance, and not registered as software as a medical device in any jurisdiction.',
  'Not a diagnosis. The engine returns physiological measurements; interpreting them for a patient is the clinician’s act.',
  'Not calibrated against outcomes. No output carries a confidence percentage, because there is nothing to calibrate one against. An answer is marked low or normal by stated rules instead.',
]
