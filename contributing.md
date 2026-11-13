# Contributing

Thanks for helping keep this list honest.
The most useful change is a correction from your own submission: a new price, a changed badge rule, a link that turned nofollow, a listing that went live.

## Rules for an entry

- You submitted a real product there yourself, recently.
  Say when in the pull request.
- Write facts with the date you saw them.
  Anything you did not see yourself, such as a DR number or a site's promise of a dofollow link, is marked as claimed.
- Use the fixed values of the data file for sign-up, gates, cost, link and badge (the [schema](data/directories.schema.json) lists them).
- Keep the note short and neutral: what the place asks for and what happened.
  No ratings, no hype, no affiliate or tracking links.
- No paid placement.
  We do not take money or a link back for an entry.

## How to change the list

1. Edit [data/directories.json](data/directories.json).
   Never edit `README.md`, `lists/`, `filters/` or `downloads/` by hand; they are generated.
2. Run `npm run build` (Node 20 or newer, no install needed).
   It checks the data and fails with a clear message if a value is wrong.
3. Run `npm run lint` to check the README with awesome-lint.
4. Open a pull request with the generated files included, and say how you know each fact.

## Places to avoid

Add a place to the `avoid` list only for something a reader can check: the form is closed, the site is down, it shows adult or gambling ads, or it links to any site with no review.
Write the reason neutrally and add the date.

## Changing the prose

The README text lives in [templates/README.md](templates/README.md).
Keep one sentence per line, plain words and no em dashes.
