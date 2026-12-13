/**
 * The published Oxynet Runtime releases.
 *
 * Mirrors `content/desktop.ts`. Nothing about a release is typed on this site: the release puts its
 * files in the same public bucket as Desktop's installers, under `runtime/`, and writes
 * `runtime/latest.json` last. The unlisted /runtime/deploy page reads that file, so a release needs
 * no change here and shows within `RELEASE_REVALIDATE_S` of publishing.
 *
 * The shape is Desktop's (oxynet-desktop `tools/publish_installers.py`: `version`, `published_at`,
 * and each file's `name`, `url`, `bytes` and `sha256`), with Runtime's files, named as
 * oxynet-runtime `tools/release.py` names them:
 *
 *   archive     oxynet-runtime-<version>.tar.gz          what Scalingo's and Heroku's buildpacks build
 *   image       oxynet-runtime-<version>-amd64.tar.gz    the image, for `docker load`
 *   packages    oxynet-runtime-<version>.cdx.json        the package list (CycloneDX)
 *   scan        oxynet-runtime-<version>.audit.json      the vulnerability scan of those packages
 *   kubernetes  oxynet-runtime-<version>-kubernetes.yaml the manifest for Kubernetes   (from 0.2.0)
 *   ecs         oxynet-runtime-<version>-ecs.json        the task definition for ECS   (from 0.2.0)
 */

export const RELEASE_URL = 'https://oxynet-downloads.s3.eu-central-1.amazonaws.com/runtime/latest.json'
export const RELEASE_REVALIDATE_S = 300

/** The four every release has, and the two deployment files a release carries from 0.2.0. */
const REQUIRED = ['archive', 'image', 'packages', 'scan'] as const
const DEPLOYMENT = ['kubernetes', 'ecs'] as const
export type RuntimeFileKind = (typeof REQUIRED)[number] | (typeof DEPLOYMENT)[number]

export interface RuntimeFile {
  name: string
  url: string
  bytes: number
  sha256: string
}

export interface RuntimeRelease {
  version: string
  published_at: string
  files: Partial<Record<RuntimeFileKind, RuntimeFile>>
}

function isFile(value: unknown): value is RuntimeFile {
  const v = value as RuntimeFile | undefined
  return (
    typeof v?.name === 'string' &&
    typeof v?.url === 'string' &&
    v.url.startsWith('https://') &&
    typeof v?.bytes === 'number' &&
    typeof v?.sha256 === 'string'
  )
}

/** The current release, or null: a page that says so beats a build or a request that fails. */
export async function getRuntimeRelease(): Promise<RuntimeRelease | null> {
  try {
    const response = await fetch(RELEASE_URL, { next: { revalidate: RELEASE_REVALIDATE_S } })
    if (!response.ok) return null
    const release = (await response.json()) as RuntimeRelease
    const files = release?.files
    const whole =
      typeof release?.version === 'string' &&
      typeof release?.published_at === 'string' &&
      REQUIRED.every((kind) => isFile(files?.[kind]))
    if (!whole) return null
    // A deployment file that is not whole is left out, never the release.
    for (const kind of DEPLOYMENT) if (!isFile(files[kind])) delete files[kind]
    return release
  } catch {
    return null
  }
}

/** Desktop's `megabytes`, which would print the package list and the scan as 0 MB. */
export function fileSize(bytes: number): string {
  return bytes >= 1_000_000 ? `${Math.round(bytes / 1_000_000)} MB` : `${Math.max(1, Math.round(bytes / 1_000))} kB`
}
