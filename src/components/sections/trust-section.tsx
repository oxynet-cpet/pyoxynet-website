import { SectionWrapper } from '@/components/shared/section-wrapper'
import { PEER_REVIEWED_COUNT } from '@/content/publications'

/**
 * The need: knowing whether to believe it (`docs/claude/landing.md`, section 4).
 *
 * Three statements, the visitor's own result first: what a single answer says
 * about itself, then the expert comparison in the papers, then what is still
 * beta. The general limits are said here once; how the models are measured,
 * the maturity tiers, the papers and the open models are on /research, one
 * click away. This
 * section replaced Validation, Publications and the pyoxynet package, whose
 * anchors land here.
 */
const POINTS: { lead: string; body: React.ReactNode }[] = [
  {
    lead: 'Each answer says whether it can be relied on.',
    body: 'It is marked low or normal by stated rules, with the reason, and never given a confidence percentage: nothing is calibrated against clinical outcomes, so a percentage would mean nothing. Where a recording cannot support an analysis, Oxynet says so and says why.',
  },
  {
    lead: 'The threshold models were checked against experts.',
    body: (
      <>
        Against expert labelling across cohorts that differ in population, protocol, ergometer
        and metabolimeter. The work is published in {PEER_REVIEWED_COUNT()} peer-reviewed papers.
      </>
    ),
  },
  {
    lead: 'Not everything is equally mature.',
    body: 'Oscillation analysis is beta: developed on one heart-failure cohort, with transportability untested. Each analysis is labelled with how far its evidence goes.',
  },
]

export function TrustSection() {
  return (
    <section id="trust" className="section-padding border-t border-hairline">
      {/* Anchors of the sections this one replaced, so old links land here. */}
      <span id="validation" aria-hidden="true" />
      <span id="publications" aria-hidden="true" />
      <span id="package" aria-hidden="true" />
      <span id="usage" aria-hidden="true" />

      <div className="section-container">
        <SectionWrapper>
          <h2 className="mx-auto mb-12 max-w-3xl text-center text-3xl sm:text-4xl font-bold tracking-tight text-balance">
            How do I know I can trust what it tells me?
          </h2>
        </SectionWrapper>

        <SectionWrapper delay={0.1}>
          <div className="mx-auto max-w-3xl">
            <ul className="divide-y divide-hairline border-y border-hairline">
              {POINTS.map((p) => (
                <li key={p.lead} className="py-6">
                  <p className="text-lg font-semibold text-foreground">{p.lead}</p>
                  <p className="mt-2 text-base leading-relaxed text-ink-body">{p.body}</p>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-base leading-relaxed text-ink-body">
              Want to study or retrain the models from the papers?{' '}
              <a
                href="/research#open-models"
                className="text-accent underline-offset-2 hover:underline"
              >
                They are open source
              </a>
              .
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="/research"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85"
              >
                All the evidence, the papers and the open models <span aria-hidden="true">→</span>
              </a>
              <a
                href="/manual"
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-accent underline-offset-2 hover:underline"
              >
                The manual (PDF) →
              </a>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}
