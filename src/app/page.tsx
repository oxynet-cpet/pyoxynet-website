import { HeroSection } from '@/components/sections/hero-section'
import { WhatItAddsSection } from '@/components/sections/what-it-adds-section'
import { TrustSection } from '@/components/sections/trust-section'
import { DoorsSection } from '@/components/sections/doors-section'
import { CustomModelsSection } from '@/components/sections/custom-models-section'
import { ContactSection } from '@/components/sections/contact-section'
import { Footer } from '@/components/layout/footer'
import { SectionRail } from '@/components/layout/section-rail'

/**
 * One section per need a first-time visitor has, each headed in the visitor's
 * own words and each with one main action (founder, 2026-11-30; the plan and
 * its rules are in `docs/claude/landing.md`): what Oxynet is (the hero), what
 * it would add to the tests they already run, what to do if their data cannot
 * leave their network (right after, founder 2026-11-30), whether to trust it,
 * whether it can follow their lab's way of reading a test, and what to do if
 * none of that answered them.
 *
 * The evidence in full, the papers and the open models are on /research; the
 * output families in detail on /developers/outputs. Every old anchor still
 * lands: the sections that were folded keep their ids as spans.
 */
export default function HomePage() {
  return (
    <main>
      <SectionRail />
      <HeroSection />
      <WhatItAddsSection />
      <DoorsSection />
      <TrustSection />
      <CustomModelsSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
