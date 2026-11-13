<!-- now -->
## Now

- **Updated:** 2026-11-13
- **Last done:** 2026-11-13: built the list locally from the backlinks records: 233 places, generated README, 7 category files, 5 filter views, CSV and JSON, animated header, social preview; awesome-lint clean except the GitHub-only rule.
- **In progress:** none.
- **Next:** owner's go to publish (steps below); then set description, topics and social preview, and run `npm run lint` again.
- **Blocked:** [decide] publishing: repo owner (wavegrain org) and go (rec: publish under `wavegrain/awesome-launch-directories`, raised 2026-11-13).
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

- [ ] [decide] Publish under `wavegrain/awesome-launch-directories`? (rec: yes, raised 2026-11-13)
- [ ] Create the public repo, push `main`.
- [ ] Description: `Launch directories, AI directories and places to post your startup, each tried with a real product: sign-up method, cost, dofollow or nofollow, badge rule and days to go live.`
- [ ] Topics (20): `awesome`, `awesome-list`, `launch-directories`, `startup-directories`, `ai-directories`, `saas-directories`, `directory-submission`, `product-launch`, `startup`, `startup-marketing`, `marketing`, `seo`, `backlinks`, `dofollow`, `link-building`, `indie-hackers`, `side-project`, `mcp`, `mcp-servers`, `ai-tools`.
- [ ] Homepage field: leave empty (no website yet).
- [ ] Settings, Social preview: upload `assets/social-preview.png`.
- [ ] Turn off Wiki and Projects; keep Issues on for corrections.
- [ ] Run `npm run lint` again; `awesome-github` should pass now.
- [ ] Share: Show HN or Indie Hackers post, and link it from the backlinks docs (owner decides where).

## Later

- [ ] Refresh the data from the backlinks records every two weeks (results, days to live, new link checks).
- [ ] After 30 days and some stars: consider a PR to sindresorhus/awesome (their template asks for a non-generated, not AI-generated list, so it may be refused).
- [ ] Options 2 and 3 of the plan reuse `scripts/build.mjs`, the header and the layout.

## Review

- 2026-11-13: `npm run check` passes; awesome-lint 2.3.0 reports only `awesome-github` ("must reside in a valid git repository"), which needs the GitHub repo.
- README rendered locally with GitHub's Markdown CSS and checked in light and dark; the header board shows even when the animation is paused.
- The first header version hid the rows until the animation played, so a paused page showed an empty board; fixed by making the resting state the visible one.
- Left out of the list: search engines, our own profiles, mails to companies, editorial posts, group rows; 13 closed or spammy places sit in "Places to avoid" without links.
- Commits are authored by the machine's global git user (a GitHub handle, not a personal name); decide before publishing whether to keep it.
