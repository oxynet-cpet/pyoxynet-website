import type { Metadata } from 'next'
import Link from 'next/link'
import { Mail } from 'lucide-react'
import { Prose, Section } from '@/components/developers/doc'
import { Footer } from '@/components/layout/footer'
import { MAILTO } from '@/content/developers/meta'
import { RETENTION_HOURS } from '@/content/facts'

export const metadata: Metadata = {
  title: 'Oxynet Runtime: the Oxynet API on your own servers',
  description:
    'Oxynet Runtime is the Oxynet CPET API in one Linux container on your own servers or with your health-data host: the same requests and answers as app.oxynet.net, with recordings and results kept on your platform. Research software, not a medical device.',
  alternates: { canonical: '/runtime' },
}

/**
 * Oxynet Runtime for the people who decide whether it may run: a hospital's IT lead and its data
 * protection officer. Every heading is their question, in their voice, as on the landing page
 * (CLAUDE.md, rule 7), and the one action is asking for a licence.
 *
 * Every fact here is from oxynet-runtime: `docs/deployment.md`, its customer sections only, and
 * `docs/spec.md`, sections 1, 6 and 8. What the licence check sends is said in full, exactly the
 * three things the guide lists and that a container is starting or stopping, because customers are
 * told exactly what leaves their servers.
 * The retention is the API's own (`RETENTION_HOURS`), since Runtime runs core's code.
 *
 * The download and the deployment steps are on /runtime/deploy, which is unlisted and given with a
 * licence: nothing here links to it.
 */

const LIST = 'list-disc pl-5 space-y-2 marker:text-ink-faint'

export default function RuntimePage() {
  return (
    <>
      <main className="pt-24 sm:pt-28 selection:bg-accent/25 selection:text-ink-strong">
        <article className="mx-auto max-w-4xl px-6 pb-24">
          <header className="mb-16">
            <p className="text-accent text-xs font-mono uppercase tracking-[0.2em] mb-4">Oxynet Runtime</p>
            <h1 className="max-w-[20ch] text-4xl font-bold leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl">
              Can we run Oxynet on our own servers?
            </h1>
            <p className="mt-6 max-w-[62ch] text-lg leading-relaxed text-ink-body">
              Yes. Oxynet Runtime is Oxynet&apos;s API in one Linux container that you run on your own
              servers or with your health-data host. Your software changes the address and the key, and
              nothing else. Recordings and results stay on your platform.
            </p>
            <p className="mt-4 max-w-[62ch] text-sm leading-relaxed text-ink-subtle">
              Research software, not a medical device: it gives measurements, not a diagnosis.
            </p>
          </header>

          <Section id="what" title="What exactly would we be running?">
            <Prose>
              <p>
                One Linux container that answers the same <code>/v1</code> requests as app.oxynet.net,
                at an address of yours. Software that already calls Oxynet&apos;s API changes the address
                and the key, and nothing else; new software is built against the same{' '}
                <Link href="/developers/api/v1">API reference</Link>.
              </p>
              <p>
                It analyses the files your software sends it, as the cart&apos;s software exported them.
                Connecting it to your REDCap or your vendor software is work we do with you. Real time,
                during the test, is later.
              </p>
            </Prose>
          </Section>

          <Section id="where" title="Where can we run it?">
            <Prose>
              <ul className={LIST}>
                <li>Scalingo.</li>
                <li>Heroku.</li>
                <li>AWS: a server with Docker, or Amazon ECS with Fargate.</li>
                <li>Kubernetes.</li>
                <li>Your own servers, with Docker.</li>
              </ul>
              <p>
                Every customer receives the same release; only the settings differ. Whether a platform
                meets your rules is your data protection officer&apos;s assessment: this page states what
                Runtime does.
              </p>
            </Prose>
          </Section>

          <Section id="data" title="What stays on our servers, and what leaves?">
            <Prose>
              <p>
                <strong>Recordings and results stay.</strong> Your software sends a file to your own
                address, and the answer comes back from it. A parsed recording is kept in a folder on the
                container for {RETENTION_HOURS} hours, or longer if the caller asks (up to seven days),
                then deleted. Sent in one request with its analyses, a file is parsed, analysed and
                dropped, and nothing is kept.
              </p>
              <p>
                <strong>One connection leaves: the licence check,</strong> at start, then once a day, and
                once more when the container stops normally, to{' '}
                <code className="break-words">https://app.oxynet.net/runtime/check</code>. It sends three
                things:
              </p>
              <ol className="list-decimal pl-5 space-y-2 marker:font-mono marker:text-[12px] marker:text-ink-subtle">
                <li>The licence, in the <code>X-API-Key</code> header.</li>
                <li>
                  The container&apos;s id: a short one-way hash of the name your platform gives the
                  container, or of its host name, so your servers&apos; names stay with you.
                </li>
                <li>
                  How many analyses it ran since the last check, for each kind: ventilatory thresholds,
                  substrate use, and oscillatory ventilation (beta: developed on one heart-failure cohort,
                  transportability untested).
                </li>
              </ol>
              <p>
                Its first check also says that the container is starting, and its last that it is stopping,
                so a restart or an update is counted as one container. Nothing else: no file, value, result,
                person or caller. Without an answer, Runtime keeps working for 14 days; a container needs one
                good check before it analyses anything.
              </p>
              <p>
                Your licence works only with your Runtime. Sent to app.oxynet.net&apos;s own API it is
                refused, so a client pointed at our service by mistake gets an error, not an analysis.
              </p>
            </Prose>
          </Section>

          <Section id="needs" title="What does it need from us?">
            <Prose>
              <ul className={LIST}>
                <li>A container with 512 MB of memory. Runtime runs one process per container.</li>
                <li>For the image, an x86_64 (amd64) platform.</li>
                <li>A folder on the container for parsed recordings, never a bucket or a remote path.</li>
                <li>HTTPS from the container to app.oxynet.net, for the licence check.</li>
                <li>
                  With two or more containers, each file sent in one request, or sticky sessions for
                  calls that upload first and analyse after.
                </li>
                <li>Your licence, as one setting. Your software sends the same licence as its key.</li>
              </ul>
            </Prose>
          </Section>

          <Section id="releases" title="How does it arrive, and how do we update it?">
            <Prose>
              <p>
                Each release comes in two forms, the same for every customer, each with its SHA-256
                checksum: an archive for platforms that build from source (Scalingo and Heroku), and an
                image for your own servers with Docker, for Amazon ECS and for Kubernetes. The files that
                deploy the image on those two come with it.
              </p>
              <p>
                With each release, for your security team: a list of every Python package it installs,
                with its version and licence, and a scan of those packages for known vulnerabilities.
              </p>
              <p>
                To update, check the new release against its checksum and deploy it as you deployed the
                first. Your settings and your licence stay.
              </p>
            </Prose>
          </Section>

          <Section id="answers" title="Will it give the same answers as app.oxynet.net?">
            <Prose>
              <p>
                Yes: the same <code>/v1</code> requests and answers as app.oxynet.net, at your own
                address. Every answer names the model and the version that produced it, and your Runtime
                describes its own API at <code>/v1/openapi.json</code>, with your address in it.
              </p>
              <p>
                Like the hosted service, it is research software, not a medical device: it gives
                measurements, not a diagnosis.
              </p>
            </Prose>
          </Section>

          <Section id="licence" title="How is it licensed, and how do we get one?" className="mb-0">
            <Prose>
              <p>
                One licence per organisation, issued by Oxynet. It has an end date and names the analyses
                it grants, and it covers all of your containers, each of which checks it on its own. It is
                also the key your software sends, as it would send a key to app.oxynet.net.
              </p>
              <p>
                To ask for one, write to us: who you are, where it will run, how many containers, and
                where your tests live today.
              </p>
            </Prose>
            <a
              href={MAILTO.runtime}
              className="mt-6 inline-flex items-center gap-2 rounded-lg bg-accent-fill px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-accent/85 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Mail className="h-4 w-4" strokeWidth={1.75} aria-hidden />
              Ask for a licence
            </a>
          </Section>
        </article>
      </main>
      <Footer />
    </>
  )
}
