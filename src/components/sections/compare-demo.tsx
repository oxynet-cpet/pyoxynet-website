'use client'

import { Compare } from '@/components/ui/compare'

const DOMAINS = [
  { color: 'bg-emerald-500', label: 'Moderate' },
  { color: 'bg-warn', label: 'Heavy' },
  { color: 'bg-rose-500', label: 'Severe' },
]

/**
 * The before and after slider: a graph the visitor already reads every week,
 * then the same graph with the context Oxynet adds drawn on it in colour.
 *
 * Its only job is recognition (founder, 2026-11-30). The thresholds are where
 * the colours change, so the copy around it never has to name them; the legend
 * names the domains and nothing else. The `demo` id stays on it so existing
 * links still land here.
 */
export function CompareDemo() {
  return (
    <div id="demo" className="scroll-mt-24 mx-auto w-fit">
      <div className="p-3 glass rounded-3xl border border-hairline">
        <Compare
          firstImage="/cpet-raw.svg"
          secondImage="/cpet-analyzed.svg"
          firstImageClassName="object-cover object-center"
          secondImageClassname="object-cover object-center"
          className="h-[300px] w-[300px] md:h-[400px] md:w-[400px] rounded-2xl"
          slideMode="drag"
          autoplay
          autoplayDuration={3000}
        />
      </div>
      <ul className="mt-4 flex flex-wrap justify-center gap-x-5 gap-y-2 text-xs text-ink-body">
        {DOMAINS.map((d) => (
          <li key={d.label} className="flex items-center gap-2">
            <span className={`h-2.5 w-2.5 rounded-full ${d.color} opacity-80`} />
            {d.label} intensity
          </li>
        ))}
      </ul>
      <p className="mt-2 text-center text-[11px] text-ink-faint">
        Drag across the graph. Domains based on Keir et al., Sports Medicine (2022).
      </p>
    </div>
  )
}
