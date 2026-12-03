# Quiet Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** One serif typeface, one quiet column and a text-first home page with the headshot, while keeping the three demos.

**Architecture:** Global tokens in `app/globals.css` and fonts in `app/layout.js` change once, and every page inherits them. The home page is rebuilt from small components that read one data file (`data/profile.js`). Legacy styles (kickers, uppercase labels, chips, mono, Playfair, scroll-snap, page fade) are deleted rather than overridden.

**Tech Stack:** Next.js 16 (app router), React 19, CSS modules, `next/font/google`, `node --test` for tests, macOS `sips` for the image.

**Spec:** `docs/superpowers/specs/2026-12-03-quiet-redesign-design.md`

## Global Constraints

- One typeface: **Source Serif 4** through `next/font/google`, CSS variable `--font-serif`, fallback `Georgia, 'Times New Roman', serif`. Weights 400 and 600 only.
- Real code only may use `ui-monospace, SFMono-Regular, Menlo, monospace`. Nothing else is mono.
- Body text 17px with line height 1.6; secondary text 15px; the name 28px; section headings 15px, weight 600, sentence case, colour `--ink-2`. Dates use `font-variant-numeric: tabular-nums`.
- Colours: page `#FFFFFF`, ink `#1C1C1C`, secondary ink `#5A5A5A`, hairline `#E6E6E6`, links `#2A4F9E` underlined with a 1px line and `text-underline-offset: 3px`. The orange `#FF611A` is not used for text.
- Text column max 640px, centred; demos may break out to 960px.
- No `text-transform: uppercase`, no chips/pills, no rules heavier than 1px, no shadows, no page-wide fade, no scroll-snap. The demo panels under `components/home/panels/` are exempt and must not be edited beyond inheriting tokens.
- Copy is sentence case, with no taglines and no facts beyond the spec. Horizon is never described anywhere new.
- Fixed copy:
  - GSI row: "Graduate Student Instructor, ENGR 100: Computational Machine Learning", "Winter 2027".
  - Zell row: "Zell Entrepreneur, Venture Track · Zell Lurie Institute", "$10,000 to build Horizon", "2026–2027", linking to `https://zli.umich.edu/meet-the-2026-2027-zell-entrepreneurs/`.

## Review Focus

1. **Old shared links:** `/about`, `/#about`, `/#contact` and `/projects/vlm-research` must all still land somewhere sensible. The test is in Task 4.
2. **Phones at 360–390px:** the header must wrap without overflowing, list rows must stack the date under the title, and the Explore tabs must still switch. This is a screenshot check in Task 7.
3. **The vCard at `/hi/contact.vcf`:** it embeds the photo, so it must use the new headshot and stay under 100 KB. The test is in Task 2.
4. **Slow font load:** before the font loads, the fallback serif must not shift the layout badly. `display: 'swap'` plus `adjustFontFallback` (the default) covers this, and the build output in Task 1 confirms it.
5. **Leftover legacy styles:** any page still using `section-label`, `.serif`, Playfair, Geist or uppercase. The scan test is in Task 1, and every later task re-runs it.

---

### Task 1: Tokens and fonts

**Files:**
- Modify: `app/layout.js` (fonts, `<html className>`), `app/globals.css` (tokens; delete `.grain`, `.tag`, `.btn-primary`, `.link-line`; `.section-label` and `.serif` become plain sentence-case serif), `components/home/home.module.css` (delete the scroll-snap block at lines 28–37)
- Delete: `app/template.js`, `components/FluidCanvas.jsx`
- Test: `tests/typography.test.mjs`

**Interfaces:**
- Produces: these CSS variables. `--serif` is the stack. `--display`, `--sans` and `--mono` all equal `var(--serif)`. `--code` holds the ui-monospace stack. The colour variables are `--paper #FFFFFF`, `--ink #1C1C1C`, `--ink-2 #5A5A5A`, `--muted #5A5A5A`, `--hairline #E6E6E6` and `--link #2A4F9E`. The old palette variables are remapped: `--olive: #2A4F9E`, `--sage: #A9B6D3`, `--sage-light: #EEF1F7`, `--rose: #8C8C8C`, `--stone: #F2F2F2`.

- [ ] **Step 1: Write the failing test** in `tests/typography.test.mjs`. It walks `app/` and `components/` (excluding `components/home/panels/`) and checks:
  - no file matches `/Geist|Playfair|Inter_Tight|font-playfair|font-inter-tight|font-geist/`;
  - no `.css` file contains `text-transform: uppercase` or `scroll-snap-type`;
  - `app/template.js` does not exist;
  - `app/layout.js` matches `/Source_Serif_4/`.
- [ ] **Step 2:** Run `npm test` and expect FAIL. All four assertions name offending files.
- [ ] **Step 3:** Implement. In `layout.js`, use `Source_Serif_4({ subsets: ['latin'], weight: ['400','600'], variable: '--font-serif', display: 'swap' })` and drop the other fonts. Set the tokens above. Set `body { font-size: 17px; line-height: 1.6 }`. Make `a` links inside prose use `--link` (add a `.prose a, a.inline` rule; nav and list rows stay ink). Replace each uppercase rule in the CSS modules outside `panels/` with sentence case: remove `text-transform` and `letter-spacing`, and set `font-family: var(--serif)`. That covers `home.module.css`, `Experience.module.css`, `blocks.module.css`, `FeaturedCard.module.css`, the project page modules, `hello.module.css` and `SiteHeader.module.css`.
- [ ] **Step 4:** Run `npm test` and expect PASS. Run `npm run build` and expect success.
- [ ] **Step 5: Commit:** `git commit -m "Type: one serif everywhere; remove mono, uppercase, snap and page fade"`

### Task 2: Headshot

**Files:**
- Create: `public/assets/headshot.jpg` (480×480 JPEG, quality ~82), made from the owner's photo. The source is `/private/tmp/claude-501/-Users-mananarora-Desktop-Resume-General-Resume-Software-Engineer-Full-Time-Resumes/2a91ce97-48c8-4a1c-9187-63f80bf67a85/images/2.png`, which is 1714×2156. If it's gone, use the copy at `$CLAUDE_JOB_DIR/tmp/headshot/original.png`.
- Modify: `components/hello/HelloPage.jsx:64` (src and alt "Manan Arora"), `app/hi/contact.vcf/route.js:30` (read `headshot.jpg`)
- Test: `tests/headshot.test.mjs`

- [ ] **Step 1: Write the failing test.** It checks:
  - `public/assets/headshot.jpg` exists and is under 100 KB;
  - its JPEG SOF0/SOF2 marker reports equal width and height of at least 400;
  - `app/hi/contact.vcf/route.js` contains `headshot.jpg`;
  - no file under `app/` or `components/` references `avatar.jpg`.
- [ ] **Step 2:** Run `npm test` and expect FAIL.
- [ ] **Step 3:** Crop a square centred on the face: about 1300px wide, top edge about 250px, so the hair top to the tie knot is in frame. Use `sips -c 1300 1300 --cropOffset 250 207`, then `sips -Z 480 -s format jpeg -s formatOptions 82`. Update the two references.
- [ ] **Step 4:** Run `npm test` and expect PASS. Open the image and check the face is centred with no hair clipped.
- [ ] **Step 5: Commit:** `git commit -m "Use the new headshot"`

### Task 3: Profile data

**Files:**
- Create: `data/profile.js`
- Modify: `components/home/About.jsx` (the `LINKS` export moves out; this file is deleted in Task 4)
- Test: `tests/profile-data.test.mjs`

**Interfaces:**
- Produces:
  - `LINKS { github, linkedin, email, resume }`;
  - `intro: string[]` (the three paragraphs below);
  - `experience: { org, role, dates, href? }[]`;
  - `honours: { title, detail, dates, href }[]`;
  - `education: { org, degree, dates }[]`.

  `LINKS.email = 'aromanan@umich.edu'` and `LINKS.resume = '/assets/Manan_Arora_Resume.pdf'`.

- [ ] **Step 1: Write the failing test.** It checks:
  - `experience` orgs in order are `['Corso Lab, University of Michigan', 'University of Michigan', 'Honeywell', 'AuxoAI']`;
  - the UMich row role equals `'Graduate Student Instructor, ENGR 100: Computational Machine Learning'` and its dates equal `'Winter 2027'`;
  - `honours[0].href` is the Zell URL, its detail includes `'$10,000'` and `'Horizon'`, and `JSON.stringify(honours)` does not match `/lending|credit|classroom|education/i`;
  - `intro.join(' ')` includes `'ENGR 100'`, `'Corso'`, `'CVPR 2027'`, `'Zell'`;
  - `education.length === 2`.
- [ ] **Step 2:** Run `npm test` and expect FAIL (module not found).
- [ ] **Step 3: Write `data/profile.js`** with this intro copy, verbatim:
  1. "I'm an MS student in Electrical and Computer Engineering at the University of Michigan, and a Graduate Student Instructor for ENGR 100: Computational Machine Learning."
  2. "I work in Jason Corso's lab on video and vision-language models: long videos, surgical video, and whether a model is actually looking at what it describes. A first-author paper is in review at CVPR 2027."
  3. "I'm a 2026–2027 Zell Entrepreneur, with $10,000 in funding to build Horizon. Before Michigan I spent two years at AuxoAI building retrieval and text-to-SQL systems, and this summer I was an AI engineering intern at Honeywell."

  The data rows:
  - **Experience:** Corso Lab / Researcher / 2026–now; UMich / GSI as above / Winter 2027; Honeywell / AI Engineering Intern / 2026; AuxoAI / AI Engineer / 2023–2025.
  - **Education:** University of Michigan / MS, Electrical and Computer Engineering / 2025–2027; Sardar Patel Institute of Technology / B.Tech, Electronics and Telecommunication / 2019–2023.
  - **Honours:** `{ title: 'Zell Entrepreneur, Venture Track · Zell Lurie Institute', detail: '$10,000 to build Horizon', dates: '2026–2027', href: <Zell URL> }`.

  Point `About.jsx` and `Footer.jsx` imports at `LINKS` from `@/data/profile`.
- [ ] **Step 4:** Run `npm test` and expect PASS.
- [ ] **Step 5: Commit:** `git commit -m "Profile data for the new home page"`

### Task 4: Home page, header, footer, /about

**Files:**
- Create: `components/home/Intro.jsx` (`<section id="about">`: 96px round headshot, `<h1>` "Manan Arora", the `intro` paragraphs, and a links row "GitHub · LinkedIn · Résumé · Email"), `components/home/Lists.jsx` (exports `ListSection({ title, rows })` and `HomeLists()`; each row shows the left text, its secondary line, and a right-aligned tabular date), `components/home/quiet.module.css`
- Modify:
  - `app/page.js` order: `<Intro/> <HomeLists/> <Explore/> <Footer/>`;
  - `components/home/Explore.jsx`: the heading block uses the new section-heading style (no kicker, no 50px h2). It sits in a 960px wrapper. The panels are untouched.
  - `components/home/Footer.jsx`: one line inside `<footer id="contact">`, the email link plus "© 2026 Manan Arora";
  - `components/home/SiteHeader.jsx` and its module: NAV is Research `/research`, Work `/work`, Writing `/writing`, Résumé (external). Plain text, 15px, wraps on phones;
  - `next.config.mjs`: add `{ source: '/about', destination: '/', permanent: true }`;
  - `components/home/home.module.css`: remove the rules that become unused.
- Delete: `components/home/About.jsx`, `components/home/Experience.jsx`, `components/home/Experience.module.css`, `components/AboutClient.jsx`, `app/about/`, `components/Slideshow.jsx` (only if nothing else imports it; check with `grep -rn Slideshow app components`)
- Test: `tests/routes.test.mjs`

**Interfaces:**
- Consumes: `LINKS`, `intro`, `experience`, `honours`, `education` from Task 3, and `researchProjects` from `data/research.js`. Research rows link to `/research#${id}` and show `status` on the right.

- [ ] **Step 1: Write the failing test.** It imports `next.config.mjs` and awaits `redirects()`, then checks:
  - it contains `/about → /`, `/projects/vlm-research → /research` and `/projects/learnpool → /projects/horizon`, all permanent;
  - `components/home/Intro.jsx` contains `id="about"`;
  - `components/home/Footer.jsx` contains `id="contact"`.
- [ ] **Step 2:** Run `npm test` and expect FAIL.
- [ ] **Step 3:** Implement the files above. The list section order on the home page is Research, Experience, Honours, Education. Make the Research rows' left text the project `title`.
- [ ] **Step 4:** Run `npm test` and expect PASS. Run `npm run build` and expect success with no `/about` page in the route list.
- [ ] **Step 5: Commit:** `git commit -m "Home: headshot, plain intro and lists; demos kept; /about redirects home"`

### Task 5: Research page in the new system

**Files:**
- Modify: `app/research/page.js` and `app/research/research.module.css`

- [ ] **Step 1:** Change the page:
  - the h1 becomes "Research" (28px, the same scale as the name); remove the kicker and the "What I'm reading ↓" link;
  - section headings use the Global Constraints style;
  - the `results` chips become one secondary line joined with " · ";
  - the count labels use the serif;
  - project rows go to the 640px column, with meta on one line above the title.
- [ ] **Step 2:** Run `npm test` (the typography scan) and `npm run build`, and expect both to pass.
- [ ] **Step 3: Commit:** `git commit -m "Research page in the quiet system"`

### Task 6: Work, project pages, blog, /hi

**Files:**
- Modify:
  - `app/projects/page.js`: the heading becomes "Work", with no `.serif`, italic or `section-label`;
  - `components/projects/FeaturedCard.jsx` and its module: no tag chips or eyebrow;
  - `components/projects/blocks/Section.jsx` and `blocks.module.css`: keep the `n` prop so existing pages don't change, but stop rendering the number; `label` renders as a 15px semibold sentence-case line;
  - `components/projects/blocks/Hero.jsx` and `StatRow.jsx`: no eyebrow uppercase, numbers in tabular serif;
  - the hard-coded olive, sage and rose hex values in `components/projects/charts/BarChart.jsx`, `charts/Heatmap.jsx`, `lilseeground/Page.jsx`, `lilseeground/GroundingDemo.jsx`, `adaptive-mappo/Page.jsx` and `adaptive-mappo/AlphaSlider.jsx` become the CSS variables from Task 1, e.g. `var(--olive)`;
  - `app/blog/page.js`: no `section-label`;
  - `components/hello/hello.module.css`: tokens only.
- Test: extend `tests/typography.test.mjs` with one more assertion: no file outside `components/home/panels/` contains `#4E5A2E`, `#B7C396`, `#BA9A91` or `#E0E7D7`, except `app/icon.svg`.

- [ ] **Step 1:** Add the assertion, run `npm test`, and expect FAIL listing the chart files.
- [ ] **Step 2:** Implement the changes above. The Horizon page content stays unchanged.
- [ ] **Step 3:** Run `npm test` and `npm run build`, and expect both to pass.
- [ ] **Step 4: Commit:** `git commit -m "Work, project pages, blog and /hi in the quiet system"`

### Task 7: Visual check and records

**Files:**
- Modify: `~/Desktop/ui-kit/knowledge/decisions/feedback-log.md` (a dated row recording that the owner chose a single serif for the whole site over "serif for headings only"; commit in the ui-kit repo), and `~/Desktop/ui-kit/knowledge/principles/look-and-feel.md` (a note that personal or editorial sites may use one serif throughout).

- [ ] **Step 1:** Run `npx next start -p 3917` and take headless Chrome screenshots with `--virtual-time-budget=4000`:
  - `/`, `/research`, `/work`, `/projects/lilseeground`, `/projects/horizon`, `/blog` and `/hi` at 1440 wide;
  - `/` and `/research` at 390 wide, plus a 500-wide window if headless clamps the width.
- [ ] **Step 2:** Check each screenshot against Global Constraints and Review Focus item 2. Fix anything that fails, then re-run `npm test` and `npm run build`.
- [ ] **Step 3:** Run the ui-house-rules checklist (`~/Desktop/ui-kit/knowledge/checklists/ui-review.md`) and fix what fails.
- [ ] **Step 4:** Write the ui-kit records and commit there. Commit any fixes here: `git commit -m "Quiet redesign: visual fixes"`.
- [ ] **Step 5:** Push the branch `redesign/quiet-serif` only. The owner deploys to `main` after reviewing the screenshots.
