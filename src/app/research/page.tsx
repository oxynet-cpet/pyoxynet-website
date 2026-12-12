import type { Metadata } from 'next'
import { Prose, Section } from '@/components/developers/doc'
import { Footer } from '@/components/layout/footer'
import { UsageTabs } from '@/components/sections/usage-tabs'
import { Badge } from '@/components/ui/badge'
import { CODE_EXAMPLES } from '@/content/code-examples'
import { MATURITY, NOT, type MaturityTone } from '@/content/evidence'
import { PEER_REVIEWED_COUNT, PUBLICATIONS } from '@/content/publications'
import { highlight } from '@/lib/shiki'
import type { PublicationType } from '@/types'

export const metadata: Metadata = {
  title: 'Research | Oxynet',
  description:
    'How the Oxynet models were checked against expert interpretation, what is mature and what is still beta, the peer-reviewed papers, and the models from the papers as open source.',
}

/**
 * The evidence, one click from the landing page's trust section
 * (`docs/claude/landing.md`). It holds what used to be three landing sections
 * (Validation, Publications and the pyoxynet package): researchers are the
 * readers who want all of it, and the landing page now keeps three lines.
 *
 * Every heading is a reader's need in their own voice, like the landing page's.
 * The maturity states and "What Oxynet is not" come from `content/evidence.ts`,
 * which the manual's Part Four agrees with. The models are described
 * generically, never their members, versions or criteria (founder, 2026-12-02:
 * "this is evolving rapidly"). An async
 * Server Component, so Shiki renders here and never ships to the client.
 */

const TYPE_LABEL: Record<PublicationType, string> = {
  research: 'Research',
  review: 'Review',
  blog: 'Blog',
  linkedin: 'LinkedIn',
  medium: 'Medium',
}

const TONE: Record<MaturityTone, string> = {
  accent: 'text-accent border-accent/35',
  warn: 'text-warn border-warn/35',
  muted: 'text-ink-subtle border-hairline',
}

const LINK = 'text-sm font-medium text-accent underline-offset-2 hover:underline'

export default async function ResearchPage() {
  const [installPipHtml, installGitHtml, usageHtml, generationHtml] = await Promise.all([
    highlight(CODE_EXAMPLES.install_pip.code, CODE_EXAMPLES.install_pip.lang),
    highlight(CODE_EXAMPLES.install_git.code, CODE_EXAMPLES.install_git.lang),
    highlight(CODE_EXAMPLES.basic_usage.code, CODE_EXAMPLES.basic_usage.lang),
    highlight(CODE_EXAMPLES.generation.code, CODE_EXAMPLES.generation.lang),
  ])
  const tabs = [
    { label: 'Install', filename: CODE_EXAMPLES.install_pip.filename, html: installPipHtml },
    { label: 'Install (git)', filename: CODE_EXAMPLES.install_git.filename, html: installGitHtml },
    { label: 'Inference', filename: CODE_EXAMPLES.basic_usage.filename, html: usageHtml },
    { label: 'Generation', filename: CODE_EXAMPLES.generation.filename, html: generationHtml },
  ]

  return (
    <>
      <main className="pt-24 sm:pt-28 selection:bg-accent/25 selection:text-ink-strong">
        <article className="mx-auto max-w-4xl px-6 pb-24">
          <header className="mb-16">
            <h1 className="max-w-[18ch] text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl">
              The evidence behind Oxynet
            </h1>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-body">
              How the models were checked, what is solid and what is still beta, the papers, and
              the models from the papers, which anyone can run.
            </p>
            <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-ink-subtle">
              The full evidence record, with every number recorded on the live API, is in{' '}
              <a href="/manual" target="_blank" rel="noopener noreferrer" className="text-accent underline-offset-2 hover:underline">
                the manual (PDF)
              </a>
              .
            </p>
          </header>

          <Section id="checked" title="How were the models checked?">
            <Prose>
              <p>
                Threshold detection is evaluated against expert labelling across cohorts that differ
                in population, protocol, ergometer and metabolimeter. The work is published in{' '}
                {PEER_REVIEWED_COUNT()} peer-reviewed papers. Agreement with an expert is what a
                model is measured by.
              </p>
              <p>
                Oxynet&apos;s models are versions kept in a registry, and they change as
                the evidence does. Every model the service runs is measured against expert labels
                across centres before the router relies on it, and every answer names the model and
                the version that produced it.
              </p>
            </Prose>
          </Section>

          <Section id="maturity" title="What is solid and what is still beta?">
            <ul className="max-w-3xl divide-y divide-hairline border-y border-hairline">
              {MATURITY.map((m) => (
                <li key={m.state} className="grid gap-2 py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
                  <span
                    className={`h-fit w-fit rounded border px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${TONE[m.tone]}`}
                  >
                    {m.state}
                  </span>
                  <p className="text-[15px] leading-relaxed text-ink-body">{m.body}</p>
                </li>
              ))}
            </ul>
          </Section>

          <Section id="limits" title="What shouldn't I use it for?">
            <ul className="max-w-3xl space-y-3">
              {NOT.map((n) => (
                <li key={n} className="text-[15px] leading-relaxed text-ink-body">
                  {n}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="papers" title="Where are the papers?">
            <ul className="max-w-3xl divide-y divide-hairline border-y border-hairline">
              {PUBLICATIONS.map((pub) => (
                <li key={pub.url} className="py-5">
                  <div className="mb-2">
                    <Badge variant={pub.type}>{TYPE_LABEL[pub.type]}</Badge>
                  </div>
                  <a
                    href={pub.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold leading-snug text-foreground transition-colors hover:text-accent"
                  >
                    {pub.title}
                  </a>
                  <p className="mt-1.5 text-sm leading-relaxed text-ink-subtle">{pub.description}</p>
                  {pub.journal && (
                    <p className="mt-2 font-mono text-xs text-ink-faint">
                      {pub.journal}
                      {pub.year && ` · ${pub.year}`}
                    </p>
                  )}
                </li>
              ))}
            </ul>
          </Section>

          <Section id="open-models" title="Can I run the models from the papers myself?">
            <Prose>
              <p>
                Yes, in Python or in R. The pyoxynet package has the open models behind the papers:
                two frozen inference models (the open version of the CNN in{' '}
                <em>Sports Medicine</em> (2026), and an LSTM) that read V̇O₂, V̇CO₂, V̇E, PetO₂ and
                PetCO₂ and place VT1 and VT2, and a generator that makes synthetic CPET tests for
                research and validation, from a conditional GAN. In R, the{' '}
                <a href="/developers/r">oxynet package</a> runs the same two inference models and
                gives the same thresholds.
              </p>
              <p>
                They were trained with <a href="https://keras.io/" target="_blank" rel="noopener noreferrer">Keras</a> and{' '}
                <a href="https://www.tensorflow.org/" target="_blank" rel="noopener noreferrer">TensorFlow</a>{' '}
                and run with LiteRT, so pyoxynet needs neither. It runs on Python{' '}
                <strong>3.10 to 3.14</strong> on Windows, Linux and macOS (Apple silicon), and puts
                second-by-second, breath-by-breath and averaged data on a one-second grid itself.
              </p>
              <p>
                These are the research models, for studying and retraining. They are not the
                production service, which the browser, the API and Oxynet Desktop use. Not sure which
                you need? <a href="/developers/python">Oxynet from Python</a> compares the two.
              </p>
            </Prose>
            <div className="mt-6 max-w-3xl">
              <UsageTabs tabs={tabs} />
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="https://pypi.org/project/pyoxynet/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85"
              >
                Install from PyPI <span aria-hidden="true">→</span>
              </a>
              <a href="https://pyoxynet.readthedocs.io/en/latest/index.html" target="_blank" rel="noopener noreferrer" className={LINK}>
                Read the docs →
              </a>
              <a href="https://github.com/oxynet-cpet/pyoxynet" target="_blank" rel="noopener noreferrer" className={LINK}>
                GitHub →
              </a>
              <a href="/developers/r" className={LINK}>
                In R →
              </a>
            </div>
          </Section>

          <Section id="now" title="What are you working on now?">
            <Prose>
              <p>
                A research loop that does not stop: every idea is tested on recordings from labs the
                model never trained on, against what experts marked by hand, and only what holds is
                written down, with the task it solved, its date and how it was tested.
              </p>
            </Prose>
            <div className="mt-5">
              <a href="/research-log" className={LINK}>
                Read the research log →
              </a>
            </div>
          </Section>
        </article>
      </main>
      <Footer />
    </>
  )
}
