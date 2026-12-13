/**
 * The doors of the ways-in map, and the URL hashes that open them.
 *
 * Kept out of `doors-explorer.tsx` because that is a client module: a server
 * component that imports a value from it gets a client reference, not the
 * value. `doors-section.tsx` (a server component) needs the hashes to give
 * each one an anchor, and the explorer needs them to select the door.
 */

export type DoorId = 'live' | 'runtime' | 'desktop' | 'browser' | 'api' | 'mcp'

/**
 * Old links into the sections the map replaced still land on the right door. `runner` is the
 * door's name before Oxynet Runtime (founder, 2026-12-12), kept so its links still land.
 */
export const HASH_TO_DOOR: Record<string, DoorId> = {
  browser: 'browser',
  api: 'api',
  mcp: 'mcp',
  agents: 'mcp',
  'agent-demo': 'mcp',
  desktop: 'desktop',
  offline: 'desktop',
  runtime: 'runtime',
  runner: 'runtime',
  redcap: 'runtime',
  live: 'live',
  device: 'live',
  embedded: 'live',
}

/**
 * The door hashes with no element of their own. The section gives each one an
 * anchor, so a link such as /#desktop scrolls to the map as well as selecting
 * the door. `agents` and `agent-demo` are left out: the explorer renders them.
 */
export const DOOR_HASHES = Object.keys(HASH_TO_DOOR).filter((h) => h !== 'agents' && h !== 'agent-demo')
