# Analysis: what makes a directory list rank and get used

- **Purpose:** The research behind this repo's name, description, topics, README layout and data model.
- **Read on:** 2026-11-13, from the GitHub API, the awesome-lint source and the GitHub docs.
- **Raw notes:** star counts, topics and README details for each repo studied are summarized below; numbers will age.

## Repos studied

| Repo                                   | Stars   | Last push  | Format                              | What we take from it                                         |
| -------------------------------------- | ------- | ---------- | ----------------------------------- | ------------------------------------------------------------ |
| sindresorhus/awesome                   | 536,236 | 2026-09-02 | Bullets, centered SVG logo          | `## Contents` first, CC0, `<picture>` for light and dark      |
| public-apis/public-apis                | 498,662 | 2026-11-11 | Tables with fixed columns           | Fixed-column tables scale to thousands of rows               |
| awesome-selfhosted/awesome-selfhosted  | 336,622 | 2026-11-07 | Bullets built from YAML             | One data file builds the README and a website                |
| punkpeye/awesome-mcp-servers           | 97,677  | 2026-11-06 | Bullets with emoji legend           | A short definition at the top; a legend for compact markers  |
| lukasmasuch/best-of-ml-python          | 23,866  | 2026-11-12 | `<details>` per item, generated     | Counts and an "updated" date up front                        |
| mmccaff/PlacesToPostYourStartup        | 8,420   | 2026-08-29 | `* Name - URL`, no descriptions     | The biggest list in this niche has no data per row           |
| soGeneri/awesome-launch                | 1,017   | 2026-06-23 | Split into five Markdown files      | Stars came from outside GitHub search (no topics)            |
| best-of-ai/ai-directories              | 898     | 2026-10-12 | Bullets, A to Z                     | Uses all 20 topics; sells a paid submission service          |
| DirectorySurf/awesome-launch-platforms | 272     | 2026-10-15 | Bullets with en dashes              | Correct awesome badge; repeats items across sections         |
| mahseema/awesome-saas-directories      | 259     | 2026-02-14 | Bullets                             | Description copied by several clones                         |
| iAmCorey/awesome-ai-directory          | 256     | 2026-02-27 | Tables with DR and monthly visits   | The only niche list with a number per row                    |

## The gap this list fills

None of the seven niche lists records, per place, the sign-up method, the price, whether the link is dofollow, whether a badge is required, how long a listing took, or when the row was last checked.
Several copy the same descriptions and the same few items, which look like self-added placements.
Two are funnels for a paid submission service.
Our data comes from 233 real tries in November 2026, so every row can carry those facts with a date and a source.
That is the one thing to lead with in the intro.

## GitHub search

- GitHub repo search matches only the name, the description and the topics unless the searcher adds `in:readme` (GitHub docs, "Searching for repositories").
- So the exact phrases people type must be in those three fields: "launch directories", "startup directories", "AI directories", "places to post your startup", "submit your startup".
- The biggest niche list does not show up for "launch directories" because that word is not in its name, description or topics.
- Topics: at most 20, lowercase with hyphens; each one has a browse page at `github.com/topics/<topic>`.
- Stars sort and "best match" weigh stars; GitHub does not publish the weights.

## Google and AI search

- Google indexes the rendered README on github.com, so the H1, the first paragraph and the H2 and H3 headings act as the page title and outline.
- A one-sentence definition at the top gives a quotable line (awesome-selfhosted, awesome-mcp-servers).
- Vendor studies (directional, not controlled): "best X" lists were 43.8% of the pages ChatGPT cited in one Ahrefs study (2025-12), and about three in four cited pages had been updated in the past year (Seer Interactive, 2026).
- So freshness matters: every row carries a "last checked" date and the README shows the newest one.
- A CSV and JSON download makes the data easy for others to cite and reuse.
- github.com is a small share of AI citations (about 0.2% in one vendor count), so a website mirror is a later option (option 4 of the plan).

## awesome-lint rules that shape the README

- One `#` heading in title case, with the badge `https://awesome.re/badge.svg` inside it.
- `## Contents` must be the first section and match every H2 and H3 below it, at most two levels.
- Each URL may appear only once in the README (`double-link`).
  This is why each directory sits in exactly one README section, and the full overlapping views live in `filters/` and `lists/`.
- Tables are allowed, but pipes must line up (`table-pipe-alignment`), so the build pads every cell.
- Every Markdown list after Contents must be `- [Name](url) - Description.`, so the playbook uses step paragraphs and the downloads use a table.
- A non-empty `contributing.md`, a license file, and no "License" heading in the README.
- `awesome-github` checks the GitHub description, the topics `awesome` and `awesome-list` and a detected license; it can only pass after the repo is on GitHub.

## Getting into sindresorhus/awesome (later, not now)

- The list must be 30 days old, pass awesome-lint and use a Creative Commons license (CC0 recommended; MIT is not accepted).
- The PR template asks for a non-generated Markdown file and a list that is not AI-generated.
  Our README is generated from data and the prose was drafted with an AI agent, so a reviewer may refuse it; awesome-selfhosted is generated and listed anyway.
- Pull requests to sindresorhus/awesome were paused on 2026-11-13.

## How the best READMEs look

- A centered header image, often an SVG, with `<picture>` and `prefers-color-scheme` for light and dark.
- Badges kept to a few: the awesome badge, a count, an "updated" date.
- A legend of emoji or short tags, so rows stay narrow.
- `<details>` blocks for long sections, so the page scans quickly.
- A custom 1280x640 social preview is rare: only 2 of the 11 repos set one, and none of the niche lists.

## Decisions for this repo

| Decision        | Choice                                                                                      | Why                                                              |
| --------------- | ------------------------------------------------------------------------------------------- | ---------------------------------------------------------------- |
| Repo name       | `awesome-launch-directories`                                                                | Literal search phrase; `awesome-` prefix for the awesome rules   |
| Description     | Names launch directories, AI directories and "places to post your startup", plus our data   | The three phrases people search for, in the matched field        |
| Format          | Tables built from `data/directories.json`                                                   | Fixed columns are the point; a generated file stays consistent   |
| Sections        | Quick filters first, then categories, each directory once                                   | Readers want "what can I do today"; awesome-lint wants one link  |
| Header          | Animated split-flap board SVG built from the data, light and dark                           | Original, shows the data, moves without being loud               |
| License         | CC0                                                                                         | Required by the awesome rules; lets others reuse the data        |
| Freshness       | Date per row and the newest date in the intro                                               | Freshness drives AI citations                                    |
| No CI           | `npm run build` and `npm run check` run locally                                             | Owner rule: no GitHub Actions                                    |
| Topics          | All 20, listed in `tasks/todo.md`                                                           | Topics are one of three searched fields                          |
