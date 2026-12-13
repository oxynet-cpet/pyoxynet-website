import { SectionWrapper } from '@/components/shared/section-wrapper'
import { IntegrationExample } from '@/components/shared/integration-example'
import { apiDemo, browserDemo, mcpDemo } from '@/content/demos'
import { RETENTION_HOURS, VENDOR_FORMATS } from '@/content/facts'
import { MAILTO } from '@/content/developers/meta'
import { DOOR_HASHES } from './door-hashes'
import { DoorsExplorer } from './doors-explorer'

/**
 * The need: data that cannot leave (`docs/claude/landing.md`, section 3). The
 * heading is the founder's own wording (2026-11-30).
 *
 * The answer comes first, then the map, which is ordered by how strict the
 * data rules are: inside the customer's ecosystem (vendor software, a data
 * system such as REDCap), Oxynet Runtime, the API on their own servers; on the
 * device, Oxynet Runtime live, later work done with the manufacturer; on the
 * exported file inside their network, Oxynet Desktop; online, the browser, the
 * REST API and the MCP server. Each frame states what its data rule means.
 *
 * This section replaced five older ones (developers, the agent demo, who it is
 * for, how it works, deployment), whose anchors land here. It no longer lists
 * who it is for, and the integration story and the pyoxynet pointer moved out
 * (to /integration and to the trust section).
 *
 * A server component on purpose: the three demo scripts are handed to the
 * client as props, so they travel in the RSC payload rather than in the
 * landing page's JavaScript.
 */
export function DoorsSection() {
  return (
    <section id="doors" className="section-padding border-t border-hairline">
      {/* Anchors of the sections folded into this one, so old links land here. */}
      <span id="how-it-works" aria-hidden="true" />
      <span id="deployment" aria-hidden="true" />
      <span id="audience" aria-hidden="true" />
      {/* Every hash the explorer turns into a door (HASH_TO_DOOR) also needs an
          element to scroll to, or a link such as /#desktop selects the door and
          leaves the visitor on the hero. */}
      {DOOR_HASHES.map((h) => (
        <span key={h} id={h} aria-hidden="true" />
      ))}

      <div className="section-container">
        <SectionWrapper>
          <div className="mx-auto mb-12 max-w-3xl text-center">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-balance mb-5">
              What if I&apos;m not allowed to share my data outside my network?
            </h2>
            <p className="text-ink-body text-lg leading-relaxed">
              Then it doesn&apos;t leave. Oxynet Desktop reads your exported files on a computer
              inside your network, and Oxynet Runtime runs Oxynet&apos;s API on your own servers.
              Online is there when your rules allow it.
            </p>
          </div>
        </SectionWrapper>

        <SectionWrapper delay={0.1}>
          <DoorsExplorer
            scripts={{ browser: browserDemo, api: apiDemo, mcp: mcpDemo }}
            formats={VENDOR_FORMATS}
            retentionHours={RETENTION_HOURS}
            links={{ desktop: MAILTO.desktop, runtime: MAILTO.runtime, partnership: MAILTO.partnership }}
          />
        </SectionWrapper>

        {/* Where Oxynet already runs, outside our own doors (founder, 2026-11-30). */}
        <SectionWrapper delay={0.15}>
          <IntegrationExample className="mt-20" />
        </SectionWrapper>
      </div>
    </section>
  )
}
