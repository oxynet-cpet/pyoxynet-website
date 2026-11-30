import { SectionWrapper } from '@/components/shared/section-wrapper'
import { CONTACT_EMAIL } from '@/content/developers/meta'

/**
 * The need: a lab with its own way of reading tests (`docs/claude/landing.md`,
 * section 5). Kept short on purpose: one paragraph, the caveat, one button.
 *
 * How a lab model is built (share, fine-tune, gate, serve) is on the partners
 * page (`/developers/partners#lab-model`), with the facts behind it: core's
 * training pipeline (`docs/pipeline.md`) and its private models, reached only
 * by the keys that name them (core v87). Cohort codes and the names of the
 * labs that already have one stay out of public copy.
 *
 * The gate for a lab model is run against that lab's own labelled tests, so
 * this section does not claim "a cohort it never saw", and it says outright
 * that a model fitted to one lab is not evidence that it transports.
 */
const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Oxynet: a model for our lab')}`

export function CustomModelsSection() {
  return (
    <section id="custom-models" className="section-padding border-t border-hairline">
      <div className="section-container">
        <SectionWrapper>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance mb-5">
              My lab reads tests its own way. Can Oxynet follow it?
            </h2>
            <p className="text-ink-body text-lg leading-relaxed">
              Yes, if you have tests your experts have marked. Oxynet fine-tunes its threshold models
              on them, so the model you call is fitted to your protocol, your population, your cart
              and the way your experts read a recording.
            </p>
            <p className="mt-4 text-ink-subtle text-sm leading-relaxed">
              A model fitted to one lab is evidence about that lab. It says nothing yet about how it
              transports to a second population, and it is reported that way.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
              <a
                href={MAIL}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85"
              >
                Discuss a model for your lab <span aria-hidden="true">→</span>
              </a>
              <a
                href="/developers/partners#lab-model"
                className="text-sm font-medium text-accent underline-offset-2 hover:underline"
              >
                How a lab model is built →
              </a>
            </div>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}
