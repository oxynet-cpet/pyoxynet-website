import type { Metadata } from 'next'
import Link from 'next/link'
import { DocHeader, Section, Prose, Callout, Facts, NextSteps } from '@/components/developers/doc'
import { CodeBlock } from '@/components/shared/code-block'
import { LINKS, OXYNET_R } from '@/content/developers/meta'

export const metadata: Metadata = {
  title: 'CPET analysis in R',
  description:
    'Find the ventilatory thresholds VT1 and VT2 in a cardiopulmonary exercise test (CPET) from R, with the open-source oxynet package. It reads metabolic cart files through spiro or whippr and runs on your own machine.',
  alternates: { canonical: '/developers/r' },
}

const INSTALL = `install.packages("remotes")
remotes::install_github("oxynet-cpet/oxynet-r")

# To read cart files too
install.packages(c("spiro", "whippr"))`

// The README's own example and output.
const FIRST = `library(oxynet)

found <- find_thresholds(ramp_test)   # the example test that comes with the package
found
#>  threshold time  VO2     VE    HR
#>        VT1  372 2979  81.39 154.3
#>        VT2  550 3656 113.90 177.2

plot(found)`

const OWN = `test <- read_cpet("my_test.xlsx")                    # with spiro, or whippr where spiro cannot
ramp <- subset(test, time >= 180 & time <= 900)      # the incremental exercise alone
find_thresholds(ramp)

# Already using spiro or whippr? Their tables go straight in
find_thresholds(spiro::spiro("my_test.xlsx"))
find_thresholds(whippr::read_data("my_test.xlsx"))`

const spiroUrl = 'https://cran.r-project.org/package=spiro'
const whipprUrl = 'https://cran.r-project.org/package=whippr'

export default function RPage() {
  return (
    <>
      <DocHeader
        eyebrow="R"
        title="Oxynet from R"
        lede={
          <p>
            The open-source <code className="font-mono text-base">oxynet</code> package finds VT1 and
            VT2 in R, on your own machine, with the research models that{' '}
            <Link href="/developers/python#pyoxynet" className="text-accent hover:underline">pyoxynet</Link>{' '}
            runs in Python. The two give the same thresholds.
          </p>
        }
      />

      <Section id="install" title="Install">
        <CodeBlock code={INSTALL} lang="r" copy />
        <div className="mt-5">
          <Facts
            rows={[
              ['Version', `${OXYNET_R.version} on GitHub`],
              ['R', `${OXYNET_R.r}; Windows, macOS, Linux; no other package needed`],
              ['Models', 'CNN (default, the open version of the one in Keir et al., Sports Medicine 2026) and LSTM; frozen'],
              [
                'Cart files',
                <span key="c">
                  Read by{' '}
                  <a href={spiroUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">spiro</a>{' '}
                  or{' '}
                  <a href={whipprUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">whippr</a>
                </span>,
              ],
              ['Where data goes', 'Nowhere; runs on your machine'],
              ['Licence', OXYNET_R.license],
              ['Source', <a key="s" href={LINKS.oxynetRRepo} className="text-accent hover:underline">github.com/oxynet-cpet/oxynet-r</a>],
            ]}
          />
        </div>
      </Section>

      <Section id="first" title="A first test">
        <CodeBlock code={FIRST} lang="r" filename="from the oxynet README" copy />
        <Prose className="mt-4">
          <p>
            Time is in seconds, and the rest is in the units of your test. When no consistent
            thresholds can be placed, <code>find_thresholds()</code> stops and says why.
          </p>
        </Prose>
      </Section>

      <Section id="own" title="Your own test">
        <CodeBlock code={OWN} lang="r" copy />
        <Prose className="mt-4">
          <p>
            <strong>Keep the incremental exercise only.</strong> Rest at the start and recovery at the
            end move the thresholds.
          </p>
          <p>
            Any data frame works that has the columns <code>time</code> (in seconds),{' '}
            <code>VO2</code>, <code>VCO2</code>, <code>VE</code>, <code>PetO2</code> and{' '}
            <code>PetCO2</code>, and <code>HR</code> if you have it. Any sampling works, breath by
            breath included.
          </p>
        </Prose>
      </Section>

      <Section id="hosted" title="Not the hosted engine">
        <Callout title="Its thresholds differ">
          <p>
            These are research models, frozen as they are. The engine behind the browser, the API
            and Oxynet Desktop runs its own, separately trained models, and the two often differ
            by tens of seconds. It also reads cart files as exported and checks the signals.
          </p>
        </Callout>
        <Prose className="mt-4">
          <p>
            R can call the hosted engine over plain HTTP, as any language can: start from the{' '}
            <Link href="/developers/api/v1">API reference</Link>.
          </p>
        </Prose>
      </Section>

      <NextSteps
        links={[
          { href: '/developers/python', label: 'Python', note: 'The same models in Python, and the hosted engine.' },
          { href: '/research', label: 'Research', note: 'The papers behind the models.' },
        ]}
      />
    </>
  )
}
