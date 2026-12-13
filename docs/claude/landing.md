# The landing page: one section per visitor question

**Status: built, 2026-11-30**, on branch `layers/any-layer`. This file is the standing rule
for the landing page; change it first, then the page.

Where each part lives: `what-it-adds-section.tsx` (2), `trust-section.tsx` (4),
`doors-section.tsx` with `doors-explorer.tsx` (3), `custom-models-section.tsx` (5),
`contact-section.tsx` (6); the maturity states and "What Oxynet is not" in
`content/evidence.ts`, shared by section 4 and `src/app/research/page.tsx`; the lab-model
steps in `/developers/partners#lab-model`.

## Why

The founder, 2026-11-30: the page is spread out and offers too many options, and every
section is written from Oxynet's side. "People do not care about our problems, they care
about theirs." A colleague said it looks "cult", like a god-given solution.

Today the landing page has nine sections, seven menu items (three of them anchors into the
same page) and about eight different calls to action. The headings name what Oxynet has (the
engine, structured measurements, the promotion gate, the package, the publications), not
what the visitor came for.

## The rules this page follows

1. **Every heading is a visitor's need, in the visitor's own voice**, usually the question
   they would ask, and the section underneath answers it. The founder's example (2026-11-30):
   not "It runs where your data is allowed to be" but "What if I'm not allowed to share my
   data outside my network?" A heading that describes Oxynet, however kindly, is not a need.
   No heading names our machinery: engine, door, registry, promotion gate, committee.
2. **Thresholds are one outcome among several, never the lead** (founder, 2026-11-30). The
   picture shows a graph the visitor already knows, with the context Oxynet adds drawn on it
   in colour; the copy does not need to name the thresholds to show them.
3. **One primary action per section**, as a button. Anything else is a text link.
4. **Moving is not deleting.** A block that leaves the landing page gets a home one click
   away, linked at the moment its reader's question comes up. The link text names what the
   reader will find ("the models from the papers, open source"), not our product name alone.
5. **Show, then say.** One real result on screen does more than five cards describing outputs.
6. **General limits are said once, plainly, in the trust section**: research software,
   measurements and not a diagnosis, no confidence percentage and why. The house rule still
   holds that oscillation analysis carries its beta status, its single heart-failure cohort
   and its untested transportability wherever it is named.
7. **No list of everyone it is for.** Who it suits shows in the needs; it is not claimed.
   Each block on the map may still say who it fits ("For clinicians, labs and students"):
   that routes one visitor to one block, it is not a list of every audience.
8. **Every old anchor still lands** somewhere sensible.

## The page, top to bottom

### 1. What is it? The hero

The words are the ones set on 2026-11-29: "Physiological intelligence, wherever you need
it.", and a paragraph ending "online for people, clinical software and AI agents, offline
on your own computer, and on your own servers." (Until Oxynet Runtime, 2026-12-12, the
paragraph ended "inside your own systems as custom work.") One button, "Try the browser app"; the
second button and the stats row (formats read, where it goes in, papers) are gone, because
they added nothing a visitor needed. The scroll cue under the button is a real link to
section 2 and is the way to everything else.

### 2. The need: getting more out of the tests I already run

- **Heading:** I already run CPETs. What would Oxynet add?
- **Shown first:** the before and after slider already in the About section
  (`compare-demo.tsx`). Its only job is to put a graph the visitor reads every week on
  screen, then the same graph with Oxynet's context drawn on it in colour. The colours say
  where each breath sits; the copy does not have to say "threshold".
- **Opening, one or two sentences:** the graph you already read, with context added: every
  breath placed in its intensity domain, the same way whoever reads the test, on whatever
  cart recorded it. It measures; the reading stays with the clinician.
- **What else comes back**, one line each, as a list rather than cards, thresholds among
  them and not first: intensity domains; substrate use and FATMAX; oscillatory ventilation
  (beta: one heart-failure cohort, transportability untested); the standard CPET
  measurements; the ventilatory thresholds; signal quality, meaning whether the recording can
  support the numbers.
- **Button:** Try it free in the browser (app.oxynet.net). **Link:** every output in detail
  (`/developers/outputs`, which exists).
- **Absorbs** About and Outputs. The problem and solution cards and the five output cards
  leave; the detail is already on `/developers/outputs`.

### 3. The need: data that cannot leave

- **Heading:** What if I'm not allowed to share my data outside my network? (the founder's
  wording, 2026-11-30)
- **Opening, one sentence, the answer first:** then it doesn't leave: Oxynet Desktop works
  on your own computer, Oxynet Runtime runs the API on your own servers, and online is
  there only if you choose. (Real time on the device is later, so the opening no longer
  names it; its door on the map stays, drawn as not a product.)
- **Shown:** the map from branch `layers/any-layer`, with each frame's data rule under its
  name:
  - The device: nothing leaves the cart.
  - Your ecosystem: no recording or result leaves your systems (since 2026-12-12: Oxynet
    Runtime's daily licence check leaves, carrying no recording, so "nothing" was no longer
    exact).
  - Your network: the file leaves your systems, not your network.
  - Online: the file leaves your network, and the parsed record is deleted after
    `RETENTION_HOURS` hours.

  One line under the map: "Strictest data rules on the left." The prompt line, the chevrons,
  the hover and the walking highlight stay as built.
- **Action:** the map itself (choose a block). Each block's panel keeps its own one button.
- **Then one link card:** "Exercise Thresholds integrates Oxynet", to
  exercisethresholds.com/oxynet (founder, 2026-11-30: reported as an integration, nothing
  else said). The same card is on `/integration`.
- **Placed right after section 2** (founder, 2026-11-30): once a visitor has seen what
  Oxynet adds, the next question is whether their data rules allow it at all.
- **Leaves:**
  - the persona sentence ("whether you are a clinician..."), by rule 6;
  - the paragraph that re-describes the map;
  - the card "The test happens. The interpretation follows.", whose story `/integration`
    already tells;
  - the card "Designed to integrate, not replace", which shrinks to a clause of the opening if
    it is still needed;
  - the pyoxynet line, now in section 4;
  - "the same method answers behind every door, one key covers the API and MCP", which moves
    into the Oxynet API block's copy.

### 4. The need: knowing whether to believe it

- **Heading:** How do I know I can trust what it tells me?
- **Three statements, in this order:**
  1. Every result says whether the recording could support it, by stated rules and with the
     reason, and never with a made-up confidence percentage: nothing is calibrated against
     clinical outcomes, so a percentage would mean nothing. Where a test cannot support an
     analysis, Oxynet says so.
  2. The threshold models were checked against expert labelling across cohorts that differ
     in population, protocol, ergometer and metabolimeter, in `PEER_REVIEWED_COUNT()`
     peer-reviewed papers.
  3. Not everything is equally mature: oscillation analysis is beta (one heart-failure
     cohort, transportability untested), and each analysis is labelled with how far its
     evidence goes.
- **Then one line:** the models evaluated in the papers are open source, for anyone who wants
  to study or retrain them (link to `/research#open-models`).
- **Button:** All the evidence, the papers and the open models (`/research`). **Link:** the
  manual (PDF).
- **Absorbs** Validation, Publications and the pyoxynet package. Moved to `/research`: the
  promotion gate and its four criteria, the maturity tiers in full, "What Oxynet is not", the
  list of papers, the package's install and usage tabs.

### 5. The need: a lab with its own way of reading tests

- **Heading:** My lab reads tests its own way. Can Oxynet follow it?
- **One paragraph:** fine-tuning on a lab's labelled tests, and the caveat that a model
  fitted to one lab is evidence about that lab.
- **Button:** Discuss a model for your lab (mail).
- **Leaves:** the step diagram, to `/developers/partners`.

### 6. The need: something this page did not answer

- **Heading:** Need something this page doesn't cover?
- **Content:** one address, one line on what helps us answer (what you have, where your tests
  live, what you want back), and the existing line for bugs.
- **Button:** the mail.
- **Leaves:** the three audience cards, which route the same visitors a third time after the
  hero and the map.

## The new page: `/research`

For researchers, and for anyone who follows "all the evidence". Its headings are needs too:

1. **How were the models checked?** The validation text, and the registry described
   generically: versions kept in a registry that change as the evidence does (never
   "reviewed": the 0.x versions were promoted without review), each measured against expert
   labels before the router relies on it, model and version named in every answer.
   Never the members, versions or criteria (founder, 2026-12-02: "this is evolving
   rapidly"). The four-criteria gate printed here until then was removed: not every served
   version was promoted through it.
2. **What is solid and what is still beta?** The three tiers.
3. **What shouldn't I use it for?** "What Oxynet is not".
4. **Where are the papers?** The list from `content/publications.ts`, as today.
5. **Can I run the models from the papers myself?** (`#open-models`) pyoxynet: what it is
   (the research models from the papers, running locally, not the production service), the
   install line, docs, GitHub and PyPI, and a pointer to `/developers/python` for "which one
   should I use".
6. **What are you working on now?** The research log (`/research-log`).

Linked from section 4, the menu, the footer and `/developers/analyses` (which points at
`/#publications` today). Added to `sitemap.ts`. `/llms.txt` already lists the papers; the
page's address goes beside them.

## Menu, rail and footer

- **Menu:** Where it runs · Research · Developers · Manual (PDF) · Contact, plus Open the
  app. Today: Ways in, Outputs, Your model, Developers, Publications, Manual (PDF), Contact.
- **"On this page" rail**, the needs in two or three words: What it adds · Can I trust it ·
  Data that can't leave · Your lab's way · Anything else.
- **Footer:** Research added; the pyoxynet links stay.

## Anchors

| Old anchor | Lands on |
|---|---|
| `#about`, `#outputs`, `#demo` | section 2 |
| `#doors`, and those already folded into it (`#how-it-works`, `#deployment`, `#audience`, `#agents`, `#agent-demo`, the door hashes) | section 3 |
| `#validation`, `#publications`, `#package`, `#usage` | section 4, which links to `/research` |
| `#custom-models` | section 5 |
| `#contact` | section 6 (two links from other repos point here) |

## Look and tone

The "cult" note is partly visual. Decisions:

- No small label above section headings: the heading is the label.
- No gradient in section headings. The gradient stays in the hero wordmark.
- No grids of same-size cards: lists, and one picture per section at most.
- The dark ground, the type, the accent and the map's frame colours stay.

## Deleted rather than moved

- `measurement-section.tsx`, already unused.
- The persona sentence and the map's re-description in section 3.
- The contact section's audience cards.

Everything else moves.

## Decisions the founder may overrule

| Decision | Alternative |
|---|---|
| The headings above (section 3's is the founder's own) | the founder's wording |
| Gradient off section headings | one gradient phrase per heading, as today |
| The custom-model step diagram moves to the partners page | it stays on the landing page |
| Contact loses its three audience cards | they stay |
| Built on branch `layers/any-layer` and released with it, once | release the ways-in branch first, then this |
| With Oxynet Runtime (drafted 2026-12-13): the hero ends "and on your own servers." | "and inside your own systems.", without "as custom work" |
| The ecosystem frame's rule: "No recording or result leaves your systems." | "Nothing leaves your systems.", with the licence check stated on the Runtime door only |
| The Runtime door has no badge, `/v1` beside its name, and live rails | a Preview badge, as Desktop has |

## Found while building

- The "On this page" rail shows from 1440px, not from `xl`: at 1280 the margin beside the
  1152px content is 64px, and the rail sat on the map. Its data-rules label is "Data rules".
- The online column of the map is wider (the network frame ends at 724, the online frame
  starts at 738) and its first block sits lower, to leave room for the two-line data rule.

## Before it ships

- `npx tsc --noEmit`, lint and build; the home page's first-load JavaScript not above
  today's 262 kB.
- Screenshots at 390, 1024, 1280 and 1440 pixels, dark and light.
- Every anchor in the table lands, and nothing on the site links to a removed id.
- Each landing section has exactly one button.
- No em dash, no confidence percentage, oscillation's beta status wherever it is named,
  numbers read from `facts.ts` and `publications.ts`.
- `python3 harness/align.py website --at ~/oxynet-worktrees/website-layers` and the registry
  check, from the orchestration repo.
- CLAUDE.md rule 4 loses "One engine, from the cart to the cloud" as an example line;
  `demos.md` and `architecture.md` follow the new structure.
