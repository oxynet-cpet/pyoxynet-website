/**
 * What the developer pages say about themselves, and the addresses they link.
 *
 * Versioning is stated rather than implied. An integration built against these
 * pages should be able to tell which API, which analysis version and which
 * edition of the docs it read. When the API gains a v2, its reference goes at
 * /developers/api/v2 beside v1, and v1 stays where it is.
 */

import results from '../../../manual/data/api-results.json'
import { PROVIDER } from '../legal'

export const DOCS = {
  /** Bump when a page changes in a way an integrator would care about. */
  version: '1.11',
  updated: '2026-12-13',
  /** The only API version that exists. Matches `info.version` in the OpenAPI schema. */
  apiVersion: 'v1',
} as const

/**
 * The analysis version the recorded examples were taken against. Read from the
 * recording itself, so the label cannot disagree with the JSON shown under it.
 */
export const RECORDED = {
  analysisVersion: results.vt.provenance.analysis_version,
  taken: results._provenance.taken,
} as const

/** pyoxynet on PyPI. Checked by hand against pypi.org on the date above. */
export const PYOXYNET = {
  version: '1.1.2',
  python: '3.10 to 3.14',
  license: 'MIT',
} as const

/** The R package `oxynet`, on GitHub (R allows no hyphen in a package name, the repository is
 *  oxynet-r). The orchestration repo's align.py compares the version with the repository's. */
export const OXYNET_R = {
  version: '0.1.0',
  r: '3.5 or later',
  license: 'MIT',
} as const

export const API_BASE = 'https://app.oxynet.net'

export const LINKS = {
  app: 'https://app.oxynet.net',
  /** Free self-serve API keys, open since 2026-10-19. */
  signup: 'https://app.oxynet.net/signup',
  apiDocs: 'https://app.oxynet.net/docs',
  openapi: 'https://app.oxynet.net/v1/openapi.json',
  llms: 'https://app.oxynet.net/llms.txt',
  llmsFull: 'https://app.oxynet.net/llms-full.txt',
  mcp: 'https://app.oxynet.net/oxynet-mcp',
  /** Oxynet's listing in Claude's connector directory, published 2026-10-20. Opens for anyone signed in to Claude. */
  claudeDirectory: 'https://claude.ai/directory/oxynet',
  /** The server's entry in the official MCP Registry, published 2026-10-27 (registry API, JSON). */
  mcpRegistry: 'https://registry.modelcontextprotocol.io/v0.1/servers?search=net.oxynet/cpet',
  sample: 'https://app.oxynet.net/v1/sample',
  manual: '/manual',
  /** The data transfer agreement template (fillable PDF). Linked, not indexed. */
  dataAgreement: '/data-agreement',
  pypi: 'https://pypi.org/project/pyoxynet/',
  pyoxynetDocs: 'https://pyoxynet.readthedocs.io/en/latest/index.html',
  pyoxynetRepo: 'https://github.com/oxynet-cpet/pyoxynet',
  oxynetRRepo: 'https://github.com/oxynet-cpet/oxynet-r',
} as const

/**
 * One address for everything commercial or access-related, the one the manual
 * prints. Subjects are pre-filled so a request arrives already sorted.
 */
export const CONTACT_EMAIL = PROVIDER.email

const mailto = (subject: string, body = '') =>
  `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}${body ? `&body=${encodeURIComponent(body)}` : ''}`

export const MAILTO = {
  key: mailto(
    'Oxynet API key request',
    'Organisation:\nWhat you want to build:\nWhich analyses (vt / eov / substrate):\nExpected volume:\n'
  ),
  feasibility: mailto(
    'Oxynet feasibility: representative CPET file',
    'Device / software and version:\nExport format and extension:\nWhat you want Oxynet to return:\n\nPlease attach one de-identified export. Remove names and dates of birth from the file and the filename.\n'
  ),
  partnership: mailto('Oxynet partnership enquiry'),
  local: mailto('Oxynet local or embedded deployment'),
  // Desktop takes two emails. The first, from any public page, tells us who is writing and
  // whether their cart's export reads in the browser (app.oxynet.net, no account), before they
  // have the application. The second, from the unlisted /desktop-preview page, carries each
  // computer's code once the application is installed. Both end with room for anything else.
  desktop: mailto(
    'Oxynet Desktop licence',
    'Name:\nRole:\nOrganisation and website:\nMetabolic cart and software (with version):\n' +
      'Did one anonymised export read at app.oxynet.net? (yes / no / not tried yet):\n' +
      'What you will use it for:\nComputers (how many, Windows or Mac):\n\n' +
      'Anything else you would like to tell us:\n'
  ),
  desktopCodes: mailto(
    'Oxynet Desktop licence',
    "Name and organisation:\nThis computer's code (one line per computer, saying which is which):\n\n" +
      'Anything else you would like to tell us:\n'
  ),
  // Runtime's licence: one per organisation (oxynet-runtime docs/spec.md, section 6). The answers
  // say where it will run and how many containers, which the licence records, and where the tests
  // live, because connecting Runtime to a REDCap or a vendor's software is work done with them.
  runtime: mailto(
    'Oxynet Runtime licence',
    'Name:\nRole:\nOrganisation and website:\n' +
      'Where it will run (Scalingo, Heroku, AWS, Kubernetes, your own servers with Docker, other):\n' +
      'How many containers:\n' +
      'Which analyses (vt / eov / substrate):\n' +
      'Where your CPET tests live today (REDCap, vendor software, a database, a shared folder):\n' +
      'Metabolic cart and software (with version):\n\n' +
      'Anything else you would like to tell us:\n'
  ),
} as const
