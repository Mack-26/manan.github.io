# Quiet redesign: one typeface, one column, demos kept

Date: 2026-12-03 · Status: approved by owner 2026-12-03 ("go ahead on the redesign")

## Why

The site reads as AI-generated. Specific tells, found in the code: three typefaces doing different jobs
(Geist body, Geist Mono used 56 times for labels/dates/links, Playfair italic on the Projects heading),
uppercase letter-spaced "kicker" labels with a leading dash, grey pill chips, heavy 3px rules over every
section, a page-wide fade-in on every route, and clever taglines ("Teaching models to watch…").

Goal, in the owner's words: "the best thing someone lays their eye on… genuine, and the reader should be
able to trust me right away." Reference the owner admires: https://vnagpal25.github.io/ — one serif for
everything, a ~600px column, a real face at the top, plain first-person prose full of specific nouns,
hairline lists with dates on the right, one link colour, no motion.

## Goals

- One typeface across the whole site, used at a few sizes and two weights. No mono, no italic-serif
  display mixing, no uppercase tracked labels.
- Home page that earns trust in five seconds: face, name, who I am, what I work on now, proof.
- Keep the three interactive demos (Perceive, Learn, Reason) on the home page, below the text.
- Every page (home, research, work/projects + the five project pages, writing/blog, /hi) uses the same
  tokens, so nothing looks like a different template.
- Add two facts the owner supplied (2026-12-03):
  - Graduate Student Instructor, Computational Machine Learning, University of Michigan.
  - Zell Entrepreneurship recipient: $10,000 in funding for building Horizon.

## Non-goals

- No dark mode or theme toggle in this pass.
- No new projects or research content; no rewrites beyond the home intro, the research page lede, the
  Horizon funding line, and list styling.
- No change to routes, URLs or the résumé PDF, except the `/about` → `/` redirect below.

## Anti-goals (failure even if it works)

- Looking like a copy of the reference site (same school and programme; recruiters may see both). So:
  not Newsreader, not dark-first, not lowercase "hey, i'm …".
- Any remaining AI tell: taglines, chips, uppercase kickers, mono metadata, gradients, page-wide fades.
- Any fact not on the résumé or given by the owner.

## Approaches considered

- **A. Quiet rebuild, demos moved to project pages.** Most trust, least work, but closest to the
  reference.
- **B. Quiet rebuild that keeps the demos (chosen by owner).** Text-first top; the existing demo section
  stays lower on the home page. (Proposed as one demo; owner kept all three.)
- **C. Typography only.** Swap fonts, drop mono and chips, keep today's layout. Smallest change, but the
  template-shaped structure (snap sections, card row, horizontal timeline) stays.

## Design (B)

### Type

- Typeface: **Source Serif 4** (variable, optical sizes), self-hosted through `next/font/google`
  (no runtime CDN). Owner's ui-kit says serif for headings only; the owner overrode this by choosing the
  single-serif reference — record it in the ui-kit feedback log.
- Scale: 17px body / 1.6 line height; 15px secondary (role lines, dates); 28px name. Section headings
  are 15px, semibold, sentence case, muted ink.
- Weights: 400 and 600 only. Dates use tabular numerals (`font-variant-numeric: tabular-nums`).
- Real code on project pages may use `ui-monospace` (system stack). Nothing else is mono.
- Implementation lever: point `--display`, `--sans` and `--mono` at the serif in `globals.css`, then
  remove the uppercase/letter-spacing/kicker styles and the Playfair/Inter Tight/Geist imports from
  `app/layout.js`.

### Colour and surface

- Light: white page (#FFFFFF), ink #1C1C1C, secondary ink #5A5A5A, hairlines #E6E6E6.
- One link colour, used only for links: deep blue #2A4F9E, underlined with a 1px offset underline.
  The orange accent (#FF611A) leaves body text; it may stay inside the demo.
- No rules heavier than 1px. No chips. No shadows.

### Layout

- Single column, max 640px text width, centred, generous top margin. The demo may break out to 960px.
- Header: name left (links home), then Research · Work · Writing · Résumé on the right, sentence case,
  plain text links. Same on every page; wraps to one row on phones.
- Remove scroll-snap, the page-wide framer-motion fade in `app/template.js`, and the fluid canvas if
  it is only decorative.

### Home page, top to bottom

1. Headshot, circle, 96px: owner-supplied studio headshot (navy suit), cropped to the face and saved as
   `public/assets/headshot.jpg` (~400px square). Also replaces `avatar.jpg` uses (e.g. /hi). The hike/dive photo pair leaves the home page.
2. Name as the only large text: "Manan Arora".
3. Intro, 2–3 short paragraphs, first person, specific nouns, no tagline. Draft:
   - I'm an MS student in Electrical and Computer Engineering at the University of Michigan, and a
     Graduate Student Instructor for Computational Machine Learning.
   - I work in Jason Corso's lab on video and vision-language models: long videos, surgical video, and
     whether a model is actually looking at what it describes. A first-author paper is in review at
     CVPR 2027.
   - I'm a 2026–2027 Zell Entrepreneur, with $10,000 in funding to build Horizon. Before Michigan I spent two years at AuxoAI building retrieval and
     text-to-SQL systems, and this summer I was an AI engineering intern at Honeywell.
4. Links row: GitHub · LinkedIn · Résumé · Email.
5. **Research** — list rows (title left, status right), each linking to `/research#<id>`; data from
   `data/research.js`.
6. **Experience** — list rows, org + role left, years right: Corso Lab (Researcher, 2026–now);
   University of Michigan (Graduate Student Instructor, ENGR 100: Computational Machine Learning, Winter 2027);
   Honeywell (AI Engineering Intern, 2026); AuxoAI (AI Engineer, 2023–2025). Replaces the horizontal
   timeline and logos.
7. **Honours** — one row: Zell Entrepreneur, Venture Track, Zell Lurie Institute, 2026–2027 cohort; $10,000
   to build Horizon. Links to https://zli.umich.edu/meet-the-2026-2027-zell-entrepreneurs/ (owner asked for the link). Small section;
   merges into Experience if it looks lonely.
8. **Education** — UMich MS ECE 2025–2027; Sardar Patel Institute of Technology, B.Tech 2019–2023.
9. **Demos** — owner's decision (2026-12-03): keep the existing "What I'm exploring" section with all
   three panels (Perceive, Learn, Reason) as it is today; only the shared type tokens reach it. (The
   builder check noted the panels are scripted illustrations; owner chose to leave them.)
10. Footer: one line, email and year.

### Other pages

- Research: same system. Drop the tagline h1 (use "Research"), results become a plain secondary line
  ("MedVidBench 23% → 83%"), not chips. Reading list keeps rows, loses mono numbers.
- Work (projects index): plain heading "Work", no Playfair italic; featured cards lose chips and kickers.
- Horizon: owner (2026-12-03) said to leave the education-vs-lending question for now. So the Horizon
  project page is unchanged (no funding line), and the Zell row and intro name Horizon without describing
  what it does. The Zell page calls it a lending product; the site page is the classroom platform.
- Project pages, blog, writing, /hi: inherit tokens; remove kickers/uppercase/mono where they appear.
  *Builder's call (Claude):* the five project pages keep their wider layouts and block system
  (`components/projects/blocks/`); only fonts, numbered/eyebrow labels and StatRow styling change, and
  chart colours move from olive/sage/rose to greys plus the one link blue. Moving them to the 640px
  column is a later pass if wanted.
- `/about` (546-line `AboutClient.jsx`, old fonts, slideshow): *Claude's call* — redirect `/about` to `/`
  (permanent, like the learnpool redirect) since the new home page is the about page; delete the
  component and drop Inter Tight/Playfair. Keep `id="about"` on the home intro and `id="contact"` on the
  footer so shared `/#about` and `/#contact` links still land.
- `FluidCanvas.jsx` is not imported anywhere: delete.
- ui-kit feedback log lives at `~/Desktop/ui-kit/knowledge/decisions/feedback-log.md`.

## Open — owner's to answer

- Until the facts below arrive: build with the GSI row undated and the Zell line exactly as the owner
  wrote it; nothing is pushed until the owner has confirmed them.


## Left to the builder

- Exact spacing values within the scale above; how the Perceive panel adapts to a 960px frame;
  whether the fluid canvas has any non-decorative role; mobile header wrapping.
