<!-- now -->
## Now

- **Updated:** 2026-11-27
- **Last done:** 2026-11-27: `scripts/import-backlinks.mjs` and `AGENTS.md` repointed to `seo/listings` (the backlinks repo moved into the seo repo); the run reads 929 places, 425 not in the list. 2026-11-25: social preview uploaded in the owner's Chrome (`assets/social-preview.png` from `main`; GraphQL `usesCustomOpenGraphImage` true). 2026-11-19: data refreshed from backlinks (merged as `99ac67c`): 469 places (was 233), 59 live (was 30), 32 to avoid (was 13); new `scripts/import-backlinks.mjs` reports what moved.
- **In progress:** none.
- **Next:** data refresh due 2026-12-03 (`node scripts/import-backlinks.mjs`, 425 places to curate); then re-render `assets/social-preview.png` (`npm run social`) and upload it again.
- **Blocked:** none.
<!-- /now -->

# Plan: Awesome Launch Directories (option 1 of `.scratch/own-directory/PLAN.md`)

Owner said build it on 2026-11-13; publishing waits for the owner's go.
Research: [research/ANALYSIS.md](../research/ANALYSIS.md).

## Build

- [x] Study 11 awesome and directory lists and the awesome-lint rules; write `research/ANALYSIS.md`.
- [x] Curate `data/directories.json` from `backlinks` (`SIGNUP-METHODS.md`, `RESULTS.md`, `projects/wavegrain-log.md` on origin/main): 233 places, 13 to avoid.
- [x] Leave out: search engines, our own profiles, mail pitches to companies, editorial posts, group rows, private addresses and names.
- [x] JSON schema for the data (`data/directories.schema.json`).
- [x] `scripts/build.mjs`: validate the data, generate README, `lists/`, `filters/`, `downloads/` and the header SVGs; `--check` fails when a file is stale.
- [x] README sections: quick filters first, then categories; each directory once (awesome-lint `double-link`).
- [x] Header art: split-flap board SVG from the data, light and dark, CSS animation, reduced motion respected.
- [x] Social preview 1280x640 PNG (`npm run social`, headless Chrome).
- [x] Playbook, FAQ, contributing guide, CC0 license, one footer line for Wavegrain.
- [x] Humanizer pass over the README template, contributing guide and notes.
- [x] `AGENTS.md` header, `CLAUDE.md` symlink, `projects-index.mjs`, local git commits.
- [x] awesome-lint: clean except `awesome-github`, which needs the repo on GitHub.
- [x] Rendered preview in the browser, light and dark screenshots.

## Publish (needs the owner's go)

- [x] Publish under `wavegrain/awesome-launch-directories`: owner said yes, 2026-11-13.
- [x] Create the public repo, push `main` (2026-11-13).
- [x] Description: `Launch directories, AI directories and places to post your startup, each tried with a real product: sign-up method, cost, dofollow or nofollow, badge rule and days to go live.`
- [x] Topics (20): `awesome`, `awesome-list`, `launch-directories`, `startup-directories`, `ai-directories`, `saas-directories`, `directory-submission`, `product-launch`, `startup`, `startup-marketing`, `marketing`, `seo`, `backlinks`, `dofollow`, `link-building`, `indie-hackers`, `side-project`, `mcp`, `mcp-servers`, `ai-tools`.
- [x] Homepage field: left empty (no website yet).
- [x] Settings, Social preview: upload `assets/social-preview.png` (GitHub's CLI cannot do it; GraphQL showed no custom image on 2026-11-13). Done 2026-11-25 in the owner's Chrome; GraphQL `usesCustomOpenGraphImage` is true.
- [x] Wiki and Projects off; Issues on for corrections.
- [x] `npm run lint` passes in full after publishing (exit 0, 2026-11-13).
- [ ] Share: Show HN or Indie Hackers post, and link it from the backlinks docs (owner decides where).

## Later

- [ ] Refresh the data from the backlinks records every two weeks (results, days to live, new link checks); last run 2026-11-19 with `node scripts/import-backlinks.mjs`.
- [ ] After 30 days and some stars: consider a PR to sindresorhus/awesome (their template asks for a non-generated, not AI-generated list, so it may be refused).
- [ ] Options 2 and 3 of the plan reuse `scripts/build.mjs`, the header and the layout.

## Review

- 2026-11-13: `npm run check` passes; before publishing, awesome-lint 2.3.0 reported only `awesome-github`; after publishing it passes in full.
- README rendered locally with GitHub's Markdown CSS and checked in light and dark; the header board shows even when the animation is paused.
- The first header version hid the rows until the animation played, so a paused page showed an empty board; fixed by making the resting state the visible one.
- Left out of the list: search engines, our own profiles, mails to companies, editorial posts, group rows; 13 closed or spammy places sit in "Places to avoid" without links.
- Commits keep the machine's global git author (a GitHub handle, not a personal name), as the owner decided on 2026-11-13.
