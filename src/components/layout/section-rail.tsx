'use client'

import { useEffect, useState } from 'react'

/**
 * Where you are on a long page.
 *
 * It was fourteen sections when this rail was added; the page was regrouped
 * into nine in 2026-10. The navbar still never says which one you are in, so
 * this is the second, quieter axis: it holds all of them and
 * never competes with "Open the app", which stays the only button in the bar.
 *
 * Deliberately absent below 1440px. The content is 1152px wide from `xl` up, so
 * at 1280 the margin is 64px and the rail sat on the ways-in map (2026-11-30);
 * a rail that overlaps the content is worse than no rail.
 */
// The visitor's needs in two or three words, one per section
// (`docs/claude/landing.md`).
const SECTIONS = [
  { id: 'what-it-adds', label: 'What it adds' },
  { id: 'doors', label: 'Data rules' },
  { id: 'trust', label: 'Can I trust it' },
  { id: 'custom-models', label: "Your lab's way" },
  { id: 'contact', label: 'Anything else' },
]

export function SectionRail() {
  const [active, setActive] = useState<string | null>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const els = SECTIONS
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null)
    if (els.length === 0) return

    // The active entry is the section the reader is IN, not the last one they
    // clicked, so it is driven by position rather than by the click handler.
    // rootMargin pins the decision line a third of the way down the viewport:
    // without it a tall section counts as "entered" while it is still mostly
    // below the fold.
    const io = new IntersectionObserver(
      (entries) => {
        const seen = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)
        if (seen.length > 0) setActive(seen[0].target.id)
      },
      { rootMargin: '-33% 0px -60% 0px', threshold: 0 },
    )
    els.forEach((el) => io.observe(el))

    // Hidden over the hero: the rail is for the long middle of the page, and
    // the first screen should be the photograph and one sentence.
    const onScroll = () => setVisible(window.scrollY > window.innerHeight * 0.85)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
    }
  }, [])

  return (
    <nav
      aria-label="Sections"
      className={`hidden min-[1440px]:flex fixed left-6 top-1/2 -translate-y-1/2 z-40 flex-col gap-px
                  transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
    >
      <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-ink-subtle mb-2 pl-3">
        On this page
      </p>
      {SECTIONS.map((s) => {
        const on = active === s.id
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            aria-current={on ? 'true' : undefined}
            className="group flex items-center gap-2.5 py-1 pr-2"
          >
            <span
              className={`w-0.5 rounded-full transition-all duration-200 ${
                on ? 'h-4 bg-accent' : 'h-3 bg-hairline group-hover:bg-ink-faint'
              }`}
            />
            <span
              className={`text-[11px] transition-colors ${
                on
                  ? 'text-foreground font-semibold'
                  : 'text-ink-subtle group-hover:text-foreground'
              }`}
            >
              {s.label}
            </span>
          </a>
        )
      })}
    </nav>
  )
}
