<!-- project-header -->
- **Name:** Awesome Launch Directories
- **Cluster:** tools
- **Status:** active
- **What:** public GitHub awesome list of launch sites, AI directories, MCP registries and GitHub lists, generated from our own submit records (sign-up, cost, link type, badge, days to live)
- **Live at:** https://github.com/wavegrain/awesome-launch-directories
- **Deploy:** not deployable; publishing is a push to a public GitHub repo
- **Read first:** `tasks/todo.md`
- **Truth:** origin/main
- **Last verified:** 2026-11-13
<!-- /project-header -->

# Agent instructions

## What this is

A public "awesome" list built from the Wavegrain submit records in `~/Documents/code/seo/listings` (the seo repo; it was the `backlinks` repo until 2026-11-27) (`SIGNUP-METHODS.md`, `RESULTS.md`, `projects/wavegrain-log.md`).
It is option 1 of `~/Documents/code/.scratch/own-directory/PLAN.md`.
Options 2 (verified remote MCP servers) and 3 (AI carousel tools) will reuse this repo's build script, header art and README layout.

## Rules

- `data/directories.json` is the only source; `README.md`, `lists/`, `filters/`, `downloads/` and `assets/header-*.svg` are generated.
  Edit the data or `templates/README.md`, then run `npm run build`.
- `npm run check` validates the data and fails when a generated file is stale; run it before every commit.
- `npm run lint` runs awesome-lint, including the `awesome-github` rule that reads the repo's description, topics and license on GitHub.
- Publish only public facts: never the owner's name, `listings+...` addresses, account names, internal ids or private notes.
  The build fails on a few known private strings; it is not a full guard, so read the diff.
- Mark anything we did not see ourselves as claimed, with its source.
- No Wavegrain promotion beyond the one footer line; no Wavegrain prices.
- No em dash anywhere; one sentence per line in prose.
- No GitHub Actions (owner rule: no GitHub CI).
- Never push, create the GitHub repo or change its settings without the owner's go.

## Refreshing the data

The data was curated from the backlinks records on 2026-11-13 and refreshed on 2026-11-19.
To refresh, run `git -C ../seo fetch`, then `node scripts/import-backlinks.mjs`: it prints the places not in the list and the entries whose result, DR or check date moved, and writes nothing.
Read those rows in `seo/listings/RESULTS.md` and `projects/wavegrain-log.md` on `origin/main`, update the matching entries by hand (results, days to live, link checks, dates), and rebuild.
Leave out search engines, our own profiles, mail pitches to companies, editorial posts, group rows and private addresses or names.
DR numbers come from `seo/listings/DR.md` (Ahrefs, read on frogdr.com).
Keep the notes neutral and short.

## Social preview

`npm run social` renders `assets/social-preview.png` (1280x640) from `assets/social-preview.html` with headless Chrome.
