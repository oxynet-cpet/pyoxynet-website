import { cn } from '@/lib/utils'

/** The integration's own page about Oxynet. */
export const INTEGRATION_URL = 'https://www.exercisethresholds.com/oxynet'

/**
 * One integration in use, shown as a link card (founder, 2026-11-30):
 * Exercise Thresholds integrates Oxynet. It is reported as an integration and
 * nothing else, so no other relationship is described wherever it appears.
 * On the landing page under the map, and on /integration.
 */
export function IntegrationExample({ className }: { className?: string }) {
  return (
    <a
      href={INTEGRATION_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn(
        'group mx-auto flex max-w-2xl flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-hairline bg-background/60 px-6 py-5 transition-colors hover:border-accent/45',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/60',
        className,
      )}
    >
      <span>
        <span className="block text-xs text-ink-subtle">An integration in use</span>
        <span className="mt-1 block text-lg font-semibold text-foreground">
          Exercise Thresholds integrates Oxynet
        </span>
      </span>
      <span className="flex-shrink-0 text-sm font-medium text-accent underline-offset-2 group-hover:underline">
        See it <span aria-hidden="true">→</span>
      </span>
    </a>
  )
}
