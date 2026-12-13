import type { MetadataRoute } from 'next'
import { DEV_PAGES } from '@/content/developers/nav'
import { VENDOR_GUIDES, guideHref } from '@/content/thresholds'

const SITE = 'https://www.oxynet.net'

/**
 * The indexable pages. Left out on purpose, being noindex: the recording stage (/demo/clip) and
 * the unlisted pages given with a licence (/desktop-preview, /runtime/deploy).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '/',
    '/ventilatory-thresholds',
    ...VENDOR_GUIDES.map(guideHref),
    '/research',
    '/integration',
    '/runtime',
    '/demo',
    ...DEV_PAGES.map((p) => p.href),
    '/terms',
    '/privacy',
  ]
  return pages.map((p) => ({ url: `${SITE}${p === '/' ? '' : p}` }))
}
