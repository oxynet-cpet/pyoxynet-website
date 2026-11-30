import { SectionWrapper } from '@/components/shared/section-wrapper'
import { CompareDemo } from './compare-demo'

const APP_URL = 'https://app.oxynet.net'

/**
 * The need: getting more out of the tests a visitor already runs
 * (`docs/claude/landing.md`, section 2).
 *
 * The picture leads, and the thresholds do not (founder, 2026-11-30): they are
 * one outcome among several, shown as the place the colours change on a graph
 * the visitor already knows. The list below names what else the same test
 * returns, the thresholds among them and not first. This section replaced the
 * About and Outputs sections, whose anchors land here.
 */
const ALSO: { what: string; detail: string; beta?: boolean }[] = [
  { what: 'Substrate use', detail: 'fat and carbohydrate oxidation, stage by stage, and FATMAX' },
  { what: 'Oscillatory ventilation', detail: 'each episode measured and located in the test', beta: true },
  { what: 'The standard measurements', detail: 'V̇O₂max, O₂ pulse and the V̇E/V̇CO₂ slope across the test' },
  { what: 'The ventilatory thresholds', detail: 'each as a time and a V̇O₂' },
  {
    what: 'Signal quality',
    detail: 'whether the recording can support each number, and why not when it cannot',
  },
]

export function WhatItAddsSection() {
  return (
    <section id="what-it-adds" className="section-padding border-t border-hairline">
      {/* Anchors of the sections this one replaced, so old links land here. */}
      <span id="about" aria-hidden="true" />
      <span id="outputs" aria-hidden="true" />

      <div className="section-container">
        <SectionWrapper>
          <div className="mx-auto mb-14 max-w-3xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance mb-5">
              I already run CPETs. What would Oxynet add?
            </h2>
            <p className="text-ink-body text-lg leading-relaxed">
              Context, on the graph you already read. Every breath is placed in its intensity
              domain, worked out the same way whoever reads the test and whichever cart recorded it.
              Oxynet measures; the reading stays with the clinician.
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper delay={0.1}>
          <div className="mx-auto grid max-w-5xl items-center gap-12 lg:grid-cols-[auto_1fr] lg:gap-16">
            <CompareDemo />

            <div>
              <h3 className="text-lg font-semibold text-foreground mb-3">And from the same test</h3>
              <ul className="divide-y divide-hairline border-y border-hairline">
                {ALSO.map((a) => (
                  <li key={a.what} className="py-3.5">
                    <p className="text-sm leading-relaxed text-ink-body">
                      <span className="font-medium text-ink-strong">{a.what}</span>: {a.detail}.
                      {a.beta && (
                        <span className="ml-2 rounded border border-warn/35 px-1.5 py-px align-[1px] font-mono text-[10px] uppercase tracking-wider text-warn">
                          beta
                        </span>
                      )}
                    </p>
                    {a.beta && (
                      <p className="mt-1 text-xs leading-relaxed text-ink-subtle">
                        Developed on one heart-failure cohort; transportability untested.
                      </p>
                    )}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href={APP_URL}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85"
                >
                  Try it free in the browser <span aria-hidden="true">→</span>
                </a>
                <a
                  href="/developers/outputs"
                  className="text-sm font-medium text-accent underline-offset-2 hover:underline"
                >
                  Every output in detail →
                </a>
              </div>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}
