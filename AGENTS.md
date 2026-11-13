<!-- project-header -->
- **Name:** Awesome Launch Directories
- **Cluster:** tools
- **Status:** active
- **What:** public GitHub awesome list of launch sites, AI directories, MCP registries and GitHub lists, generated from our own submit records (sign-up, cost, link type, badge, days to live)
- **Live at:** none yet (local only; publishing waits for the owner's go)
- **Deploy:** not deployable; publishing is a push to a public GitHub repo
- **Read first:** `tasks/todo.md`
- **Truth:** local main (no remote yet)
- **Last verified:** 2026-11-13
<!-- /project-header -->

# Agent instructions

## What this is

A public "awesome" list built from the Wavegrain submit records in `~/Documents/code/backlinks` (`SIGNUP-METHODS.md`, `RESULTS.md`, `projects/wavegrain-log.md`).
It is option 1 of `~/Documents/code/.scratch/own-directory/PLAN.md`.
Options 2 (verified remote MCP servers) and 3 (AI carousel tools) will reuse this repo's build script, header art and README layout.

## Rules

- `data/directories.json` is the only source; `README.md`, `lists/`, `filters/`, `downloads/` and `assets/header-*.svg` are generated.
  Edit the data or `templates/README.md`, then run `npm run build`.
- `npm run check` validates the data and fails when a generated file is stale; run it before every commit.
- `npm run lint` runs awesome-lint; the `awesome-github` rule passes only once the repo is on GitHub with its description, topics and license.
- Publish only public facts: never the owner's name, `listings+...` addresses, account names, internal ids or private notes.
  The build fails on a few known private strings; it is not a full guard, so read the diff.
- Mark anything we did not see ourselves as claimed, with its source.
- No Wavegrain promotion beyond the one footer line; no Wavegrain prices.
- No em dash anywhere; one sentence per line in prose.
- No GitHub Actions (owner rule: no GitHub CI).
- Never push, create the GitHub repo or change its settings without the owner's go.

## Refreshing the data

The data was curated once from the backlinks records on 2026-11-13.
To refresh, read the new rows in `backlinks/RESULTS.md` and `projects/wavegrain-log.md` on `origin/main`, update the matching entries by hand (results, days to live, link checks, dates), and rebuild.
Keep the notes neutral and short.

## Social preview

`npm run social` renders `assets/social-preview.png` (1280x640) from `assets/social-preview.html` with headless Chrome.
