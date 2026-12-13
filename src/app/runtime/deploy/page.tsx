import type { Metadata } from 'next'
import { Download, Mail } from 'lucide-react'
import { Callout, Prose, Section } from '@/components/developers/doc'
import { Footer } from '@/components/layout/footer'
import { CodeBlock } from '@/components/shared/code-block'
import { CONTACT_EMAIL, MAILTO } from '@/content/developers/meta'
import { publishedOn } from '@/content/desktop'
import { RETENTION_HOURS } from '@/content/facts'
import {
  fileSize,
  getRuntimeRelease,
  RELEASE_REVALIDATE_S,
  type RuntimeFileKind,
} from '@/content/runtime'

/**
 * Oxynet Runtime for the people given the link with their licence: the download and the deployment
 * guide. Modelled on /desktop-preview, and unlisted the same way: nothing links here, it is out of
 * the sitemap and /llms.txt, and it is noindex rather than in robots.txt, because that file is public
 * and a crawler told not to fetch a page never sees its noindex. A licence, not this address, is
 * what controls use: without one the release's models do not open.
 *
 * What it states about a release comes from the file the release publishes (content/runtime.ts).
 * The guide is oxynet-runtime's `docs/deployment.md`, its customer sections only, never its
 * "Notes on this draft", which are internal. The commands carry the published version once there
 * is one, so they can be copied as they stand.
 */
export const revalidate = RELEASE_REVALIDATE_S

export const metadata: Metadata = {
  title: 'Oxynet Runtime: download and deploy',
  description:
    'Download Oxynet Runtime and deploy it on Scalingo, Heroku or your own servers with Docker. Research software, not a medical device.',
  robots: { index: false, follow: false },
}

const FILES: { kind: RuntimeFileKind; title: string; body: string }[] = [
  { kind: 'archive', title: 'The archive', body: 'For platforms that build from source: Scalingo and Heroku.' },
  {
    kind: 'image',
    title: 'The image',
    body: 'For your own servers, with Docker. Built for x86_64.',
  },
  {
    kind: 'packages',
    title: 'The package list',
    body: 'For your security team: every Python package it installs, with its version and licence (CycloneDX).',
  },
  {
    kind: 'scan',
    title: 'The vulnerability scan',
    body: 'For your security team: what a scan of those packages for known vulnerabilities found (OSV).',
  },
]

const SETTINGS: React.ReactNode[][] = [
  [
    'OXYNET_LICENCE',
    <>
      Your licence, <code>rt_live_</code> and 43 characters. Your callers send the same key
    </>,
    'Runtime does not start',
  ],
  [
    'OXYNET_ROOT',
    'The folder where parsed recordings are kept',
    <>
      <code>$HOME/data</code> from the archive, <code>/srv/data</code> in the image
    </>,
  ],
  [
    'PORT',
    'The port to listen on',
    <>
      Set by Scalingo and Heroku; <code>8000</code> in the image
    </>,
  ],
  [
    'OXYNET_RATE_LIMIT_PER_MIN',
    <>
      Requests a minute per key and container; <code>0</code> for no limit
    </>,
    '120',
  ],
  [
    'OXYNET_PUBLIC_URL',
    'The address your API description names, if a proxy in front of Runtime hides it',
    'The address each request came to',
  ],
]

const LICENCE_ANSWERS: [string, string, React.ReactNode][] = [
  [
    '503 LICENCE_NOT_CHECKED',
    'Just started, and the licence not yet confirmed',
    'Wait: it asks every minute. If it lasts, let the container reach app.oxynet.net over HTTPS',
  ],
  [
    '503 LICENCE_CHECK_OVERDUE',
    'No answer from app.oxynet.net for more than 14 days',
    'Let the container reach app.oxynet.net; analyses resume at the next check',
  ],
  ['403 LICENCE_EXPIRED', "The licence's end date has passed", 'Ask Oxynet to extend it'],
  ['403 LICENCE_SWITCHED_OFF', 'Oxynet switched the licence off', 'Contact Oxynet'],
  [
    '403 LICENCE_UNKNOWN',
    'Oxynet does not know this licence',
    <>
      Check <code>OXYNET_LICENCE</code> against the licence you were issued
    </>,
  ],
  [
    '503 MODELS_LOCKED',
    "The release's models open with a key app.oxynet.net has not given this licence",
    'Install the current release; if it lasts, contact Oxynet',
  ],
]

/** A table in the developer pages' style: mono headings, hairlines, scrolling on a narrow screen. */
function Table({ head, rows, mono = 0 }: { head: string[]; rows: React.ReactNode[][]; mono?: number }) {
  return (
    <div className="max-w-3xl overflow-x-auto rounded-xl border border-hairline">
      <table className="w-full text-sm min-w-[36rem]">
        <thead>
          <tr className="border-b border-hairline bg-surface/40 text-left">
            {head.map((h) => (
              <th key={h} className="px-4 py-2.5 text-[10px] font-mono uppercase tracking-[0.14em] text-ink-subtle font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i} className="border-t border-hairline align-top">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={
                    j < mono
                      ? 'px-4 py-2.5 font-mono text-xs text-ink-strong whitespace-nowrap'
                      : 'px-4 py-2.5 text-ink-body [&_code]:font-mono [&_code]:text-[12.5px] [&_code]:text-ink-strong'
                  }
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

/** A command under a step, copyable. */
function Command({ code }: { code: string }) {
  return (
    <div className="mt-2 mb-1">
      <CodeBlock code={code} lang="bash" copy />
    </div>
  )
}

/**
 * Desktop's numbered steps (`DesktopSteps` in desktop-downloads.tsx), in its style but rendered here:
 * importing that client module would bring its motion library to this page for an ordered list.
 * Inline code and links are styled as Prose styles them, and only directly in a step, so a
 * command's own block keeps the highlighter's look.
 */
function StepList({ children }: { children: React.ReactNode }) {
  return (
    <ol className="max-w-3xl space-y-3 text-[15px] text-ink-body leading-relaxed list-decimal pl-5 marker:font-mono marker:text-[12px] marker:text-ink-subtle [&_strong]:text-ink-strong [&_strong]:font-medium [&_li>code]:font-mono [&_li>code]:text-[13px] [&_li>code]:text-ink-strong [&_li>code]:bg-surface [&_li>code]:px-1.5 [&_li>code]:py-0.5 [&_li>code]:rounded [&_li>a]:text-accent [&_li>a:hover]:underline [&_li>a]:underline-offset-2">
      {children}
    </ol>
  )
}

const BUTTON =
  'inline-flex items-center justify-center gap-2 h-10 px-4 rounded-lg border border-hairline text-sm font-medium text-ink-strong hover:bg-surface transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background'

export default async function RuntimeDeployPage() {
  const release = await getRuntimeRelease()
  const v = release?.version ?? '<version>'
  const archive = `oxynet-runtime-${v}.tar.gz`
  const image = `oxynet-runtime-${v}-amd64.tar.gz`

  return (
    <>
      <main className="pt-24 sm:pt-28">
        <article className="max-w-3xl mx-auto px-6 pb-24">
          <header className="mb-12 pb-8 border-b border-hairline">
            <p className="text-accent text-xs font-mono uppercase tracking-[0.2em] mb-4">Deployment guide</p>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-foreground mb-4 leading-tight">
              Oxynet Runtime
            </h1>
            <div className="text-ink-body text-lg leading-relaxed">
              Oxynet&apos;s API on your own platform: the same <code className="font-mono text-[0.9em]">/v1</code>{' '}
              requests and answers as app.oxynet.net, at your own address. Your software changes the
              address and the key, and nothing else. Recordings and results stay on your platform.
              Research software, not a medical device: it gives measurements, not a diagnosis.
            </div>
            {release && (
              <p className="mt-6 text-[11px] font-mono text-ink-subtle">
                version {release.version} · published {publishedOn(release.published_at)}
              </p>
            )}
          </header>

          <Section id="download" title="Download">
            {release ? (
              <>
                <Prose className="mb-5">
                  <p>
                    Each release comes in two forms, the same for every customer, with a package list and a
                    vulnerability scan beside them, and each file with its SHA-256 checksum.
                  </p>
                </Prose>
                <ul className="rounded-xl border border-hairline divide-y divide-hairline overflow-hidden">
                  {FILES.map(({ kind, title, body }) => {
                    const file = release.files[kind]
                    return (
                      <li key={kind} className="flex flex-col sm:flex-row sm:items-center gap-4 px-4 py-5 sm:px-5">
                        <div className="flex-1 min-w-0">
                          <p className="text-[15px] font-medium text-ink-strong">{title}</p>
                          <p className="text-sm text-ink-body leading-relaxed mt-1">{body}</p>
                          <p className="text-[11px] font-mono text-ink-subtle mt-2 break-all">
                            {file.name} · {fileSize(file.bytes)}
                          </p>
                          <p className="text-[11px] font-mono text-ink-subtle mt-1 break-all">SHA-256 {file.sha256}</p>
                        </div>
                        <a href={file.url} className={`shrink-0 ${BUTTON}`}>
                          <Download className="h-4 w-4" strokeWidth={1.75} aria-hidden />
                          Download
                        </a>
                      </li>
                    )
                  })}
                </ul>
                <Prose className="mt-6 mb-2">
                  <p>Check a file against its checksum before you deploy it:</p>
                </Prose>
                <Command code={`shasum -a 256 ${archive}`} />
              </>
            ) : (
              <Callout tone="warn" title="Not available just now">
                <p>
                  The downloads could not be reached. Try again in a few minutes, or write to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="text-accent hover:underline underline-offset-2">
                    {CONTACT_EMAIL}
                  </a>
                  .
                </p>
              </Callout>
            )}
          </Section>

          <Section id="needs" title="What it needs">
            <Prose>
              <p>
                One container of 512 MB. Runtime runs one process per container, and one analysis or
                upload at a time: others wait their turn, so its memory stays the same however many arrive
                together, and more containers give more at once. On Scalingo it peaked at about 205 MB, and
                a VT analysis took about half a second (about 1 s for the slowest of 88 public test
                files). Runtime starts listening within a few seconds; Scalingo and Heroku allow 60.
              </p>
            </Prose>
          </Section>

          <Section id="settings" title="Settings">
            <Table head={['Setting', 'What it is', 'When unset']} mono={1} rows={SETTINGS} />
            <Prose className="mt-4">
              <p>
                <code>OXYNET_ROOT</code> must be a folder on the container itself, never a bucket or a
                remote path.
              </p>
            </Prose>
          </Section>

          <Section id="scalingo" title="Scalingo">
            <StepList>
              <li>
                <strong>Create the app</strong>, in Scalingo&apos;s dashboard or with its command line:
                <Command code="scalingo create <app>" />
              </li>
              <li>
                <strong>Set the licence:</strong>
                <Command code="scalingo --app <app> env-set OXYNET_LICENCE=<key>" />
              </li>
              <li>
                <strong>Deploy the archive.</strong> Scalingo builds it with its Python buildpack: Python
                3.13, then the packages the archive lists, at pinned versions checked against their hashes.
                <Command code={`scalingo --app <app> deploy ${archive}`} />
              </li>
              <li>
                <strong>Choose the container.</strong> M is 512 MB, and one is enough:
                <Command code="scalingo --app <app> scale web:1:M" />
              </li>
              <li>
                <strong>With two or more containers, turn on sticky sessions</strong> for the app
                (Scalingo&apos;s dashboard, or its API&apos;s <code>sticky_session</code> setting).
                Scalingo&apos;s router then sets a cookie, <code>sc-sticky-session</code>, that your
                callers must keep: see <a href="#containers">Two or more containers</a> below.
              </li>
              <li>
                <strong>Check it.</strong> <code>https://&lt;your-app-address&gt;/health</code> answers{' '}
                <code>200</code>, and the log shows <code>Uvicorn running on</code>:
                <Command code="scalingo --app <app> logs -f" />
              </li>
            </StepList>
            <Prose className="mt-5">
              <p>
                In our tests on one M container: listening 1.8 to 3.3 s after the container started; a
                first deployment took 101 to 143 s, a later one 76 s with Scalingo&apos;s build cache; a VT
                analysis took 0.57 to 0.58 s typically at Scalingo&apos;s router.
              </p>
            </Prose>
          </Section>

          <Section id="heroku" title="Heroku">
            <StepList>
              <li>
                <strong>Create the app</strong> (Europe shown):
                <Command code="heroku create <app> --region eu" />
              </li>
              <li>
                <strong>Set the licence:</strong>
                <Command code="heroku config:set OXYNET_LICENCE=<key> -a <app>" />
              </li>
              <li>
                <strong>Deploy the archive</strong> with Heroku&apos;s builds plugin, installed once:
                <Command
                  code={[
                    'heroku plugins:install @heroku-cli/heroku-builds',
                    'heroku buildpacks:set heroku/python -a <app>',
                    `heroku builds:create --source-tar ${archive} -a <app>`,
                  ].join('\n')}
                />
                Or <strong>deploy the image</strong> through Heroku&apos;s container registry:
                <Command
                  code={[
                    `docker load -i ${image}`,
                    'heroku stack:set container -a <app>',
                    'heroku container:login',
                    `docker tag oxynet-runtime:${v} registry.heroku.com/<app>/web`,
                    'docker push registry.heroku.com/<app>/web',
                    'heroku container:release web -a <app>',
                  ].join('\n')}
                />
              </li>
              <li>
                <strong>Choose the dynos.</strong> One Eco or Basic dyno runs one container; Eco sleeps
                after 30 minutes without a request, and the next request then waits about 12 s. Two or
                more need Standard-1X or larger:
                <Command code="heroku ps:scale web=2:Standard-1X -a <app>" />
              </li>
              <li>
                <strong>With two or more dynos, turn on session affinity.</strong> Heroku&apos;s router
                then sets a cookie, <code>heroku-session-affinity</code>, that your callers must keep:
                <Command code="heroku features:enable http-session-affinity -a <app>" />
              </li>
              <li>
                <strong>Check it.</strong> <code>https://&lt;your-app-address&gt;/health</code> answers{' '}
                <code>200</code>:
                <Command code="heroku logs --tail -a <app>" />
              </li>
            </StepList>
            <Prose className="mt-5">
              <p>
                In our tests on one Eco dyno: listening 2.7 to 6.3 s after the start; a VT analysis took
                0.65 to 0.72 s typically at Heroku&apos;s router.
              </p>
            </Prose>
          </Section>

          <Section id="docker" title="Docker, on your own servers">
            <StepList>
              <li>
                <strong>Load the image:</strong>
                <Command code={`docker load -i ${image}`} />
              </li>
              <li>
                <strong>Run it</strong>, with a volume if parsed recordings should survive a restart:
                <Command
                  code={[
                    'docker run -d -p 8000:8000 -e OXYNET_LICENCE=<key> \\',
                    `  -v oxynet-data:/srv/data oxynet-runtime:${v}`,
                  ].join('\n')}
                />
                The image checks its own health on <code>/health</code> every 30 seconds.
              </li>
              <li>
                <strong>Behind a load balancer with two or more containers</strong>, turn on its
                cookie-based sticky sessions, as for Scalingo and Heroku.
              </li>
            </StepList>
          </Section>

          <Section id="calling" title="Calling it">
            <Prose>
              <p>
                As app.oxynet.net is called. Send the key in the <code>X-API-Key</code> header.
              </p>
              <p>
                <strong>In one request, keeping nothing:</strong> <code>POST /v1/analyze/content</code> with
                the file and the analyses in one JSON body (<code>filename</code>, <code>content</code>,{' '}
                <code>analyses</code>), or <code>POST /v1/analyze</code> as a form upload (field{' '}
                <code>file</code>, and <code>analyses</code> such as <code>vt,eov</code>; <code>eov</code>{' '}
                is oscillatory ventilation, beta: developed on one heart-failure cohort, transportability
                untested). The file is parsed, analysed and dropped; no <code>cpet_id</code> comes back.
                This is the call to use on two or more containers.
              </p>
              <p>
                <strong>In two steps, to ask several questions of one recording:</strong>
              </p>
            </Prose>
            <div className="mt-3">
              <StepList>
                <li>
                  <strong>Upload:</strong> <code>POST /v1/cpet/content</code> with the file in a JSON body
                  (<code>filename</code>, <code>content</code>), or <code>POST /v1/cpet</code> as a form
                  upload. The answer carries a <code>cpet_id</code>.
                </li>
                <li>
                  <strong>Analyse:</strong> <code>POST /v1/cpet/&lt;cpet_id&gt;/analyze</code> with{' '}
                  <code>{'{"analyses": ["vt"]}'}</code>.
                </li>
                <li>
                  <strong>Delete</strong> when done: <code>DELETE /v1/cpet/&lt;cpet_id&gt;</code>.
                </li>
              </StepList>
            </div>
            <Prose className="mt-5">
              <p>
                Your Runtime describes its own API at{' '}
                <code className="break-words">https://&lt;your-address&gt;/v1/openapi.json</code>, with your
                address in it. Only <code>/v1</code>, <code>/health</code> and <code>/ready</code> answer;
                any other path gets <code>404</code> (<code>NOT_IN_RUNTIME</code>). A <code>429</code>{' '}
                (<code>RATE_LIMITED</code>) says how long to wait, in the <code>Retry-After</code> header and
                in <code>context.retry_after_s</code>: wait, then send the request again.
              </p>
            </Prose>

            <h3 id="licence-answers" className="mt-8 mb-3 text-base font-semibold text-ink-strong scroll-mt-24">
              What the licence answers
            </h3>
            <Prose className="mb-4">
              <p>
                On every <code>/v1</code> call and on <code>/ready</code> (<code>/health</code> always
                answers):
              </p>
            </Prose>
            <Table head={['Code', 'When', 'What to do']} mono={1} rows={LICENCE_ANSWERS} />
            <Prose className="mt-4">
              <p>
                Use <code>/ready</code> for a load balancer&apos;s or a monitor&apos;s check: it answers{' '}
                <code>200</code> only while analyses can run.
              </p>
            </Prose>
          </Section>

          <Section id="containers" title="Two or more containers">
            <Prose>
              <p>
                Send each file in one request (<code>POST /v1/analyze</code> or{' '}
                <code>/v1/analyze/content</code>, above): nothing is kept, so any container can answer it,
                and nothing else is needed.
              </p>
              <p>
                The two steps keep the recording in the container that parsed it, so the analysis must
                reach that same container: turn on sticky sessions, and keep the router&apos;s cookie
                between the upload and the analysis (a session object in most HTTP libraries does it for
                you). In our tests with two containers, without sticky sessions 9 or 10 analyses in 20 got{' '}
                <code>CPET_NOT_FOUND</code>; with them and a client keeping cookies, 20 in 20 were
                answered. A restart or a deployment resets the cookie.
              </p>
            </Prose>
          </Section>

          <Section id="stays" title="What stays on your platform">
            <Prose>
              <ul className="list-disc pl-5 space-y-3 marker:text-ink-faint">
                <li>
                  <strong>Recordings and results.</strong> A parsed recording is kept in{' '}
                  <code>OXYNET_ROOT</code> for {RETENTION_HOURS} hours, or longer if the caller asks (up to
                  seven days), then deleted. Scalingo and Heroku do not keep a container&apos;s disk, so a
                  restart or a new deployment deletes it sooner: upload and analyse together.
                </li>
                <li>
                  <strong>The one connection out</strong> is the licence check, at start and then once a
                  day, to <code className="break-words">https://app.oxynet.net/runtime/check</code>. It sends
                  three things: the licence (in the <code>X-API-Key</code> header), the container&apos;s
                  id, and its number of analyses since the last check, per analysis (VT, substrate, and
                  oscillatory ventilation, which is beta: developed on one heart-failure cohort,
                  transportability untested). Nothing else: no file, value, result, person
                  or caller. The container&apos;s id is a short one-way hash of the name your platform
                  gives the container (<code>web-1</code>) or of its host name, so your servers&apos; names
                  stay with you. Without an answer, Runtime keeps working for 14 days. A container needs
                  one good check before it analyses anything.
                </li>
                <li>
                  <strong>Your licence works only with your Runtime.</strong> Sent to app.oxynet.net&apos;s
                  own API, it is refused (<code>RUNTIME_LICENCE</code>), so a client pointed at our service
                  by mistake gets an error, not an analysis.
                </li>
              </ul>
            </Prose>
          </Section>

          <Section id="updating" title="Updating">
            <Prose>
              <p>
                Each release is a new archive and a new image; your settings and your licence stay. Check
                the checksum, then deploy it as above. Scalingo starts the new container before it stops the
                old one, so there is no gap (both ran for about half a minute in our tests). Heroku restarts
                the dynos with the new build.
              </p>
            </Prose>
          </Section>

          <Section id="start" title="When it does not start">
            <Prose>
              <p>
                Runtime says why in one line of the log, starting{' '}
                <code>oxynet-runtime: not started.</code>: no licence, a licence of the wrong shape (a
                character lost in copying), <code>OXYNET_ROOT</code> not a folder on the container, or a
                model file missing or different from the release. Once started, it says{' '}
                <code>oxynet-runtime: licence confirmed until &lt;date&gt;</code> after its first good
                check, and why it refuses if the licence is refused. When it stops, it says its peak
                memory: <code>oxynet-runtime: stopped; peak memory &lt;N&gt; MB</code>.
              </p>
              <p>
                If that line does not say enough, send it to{' '}
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. Please do not send a recording.
              </p>
            </Prose>
          </Section>

          <Section id="licence" title="Get a licence" className="mb-0">
            <Prose className="mb-5">
              <p>
                Nothing runs until a licence is set. Oxynet issues one licence per organisation: it has an
                end date, names the analyses it grants and covers all of your containers. Tell us where it
                will run and how many containers; to extend a licence, write to the same address.
              </p>
            </Prose>
            <a href={MAILTO.runtime} className={BUTTON}>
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
