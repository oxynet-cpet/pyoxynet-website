import { SectionWrapper } from '@/components/shared/section-wrapper'
import { CONTACT_EMAIL } from '@/content/developers/meta'

const TEAM_EMAIL = 'oxynetcpetinterpreter@gmail.com'

/**
 * The need: something the page did not answer (`docs/claude/landing.md`,
 * section 6).
 *
 * One address and one button. The three audience cards that used to sit here
 * routed the same visitors a third time, after the hero and the map; the mail
 * now carries three prompts instead, which is what lets us answer quickly.
 */
const MAIL = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Oxynet')}&body=${encodeURIComponent(
  'What we have:\nWhere our tests live:\nWhat we want back:\n',
)}`

export function ContactSection() {
  return (
    <section id="contact" className="section-padding border-t border-hairline">
      <div className="section-container">
        <SectionWrapper>
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance mb-5">
              Need something this page doesn&apos;t cover?
            </h2>
            <p className="text-ink-body text-lg leading-relaxed">
              Write to us. It helps to say what you have, where your tests live and what you want
              back.
            </p>
            <div className="mt-8">
              <a
                href={MAIL}
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85"
              >
                Write to {CONTACT_EMAIL} <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="mt-8 text-sm text-ink-subtle">
              Bugs, feature requests and anything else:{' '}
              <a href={`mailto:${TEAM_EMAIL}`} className="text-accent underline-offset-2 hover:underline">
                {TEAM_EMAIL}
              </a>
            </p>
          </div>
        </SectionWrapper>
      </div>
    </section>
  )
}
