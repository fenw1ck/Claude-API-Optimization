# NOW: Claude API Optimization (Request Builder)

The quick read: a one-screen summary of README.md. Read this first; open the README only for the part your work touches.

Updated: 2 Dec 2026

## Goal

A form that turns a request for any of fenw1ck's projects into a clear, structured ticket for Claude, so each job needs fewer questions, less re-reading and less API.

## Rules

- The README Rules apply: Road Map first and Completed last, name the next step, pull requests, testing last.
- The whole page is `index.html` with no build step; the projects it knows are in `projects.json` (add a project there).
- Every project follows `README-TEMPLATE.md` and keeps a `NOW.md` from `NOW-TEMPLATE.md`; tickets send Claude to `NOW.md` first.
- The form sizes the job (Quick, Normal, Thorough) from the "Done when" lines, extra projects and bundle parts. Nobody picks it by hand.
- Art is always built and saved in Art Assets, then copied into other projects.
- Drafts and remembered answers stay in the visitor's browser.
- Ticket wording is short and plain, written as instructions to Claude.

## Next up (at most three)

The top of README.md's Road Map (five stages: foundations, sturdier forms, tools for repetitive tasks, common problems, finish). Pending: GitHub Pages, and merging PR #12 before the five `NOW.md` pull requests, both need the owner.

1. A test script for the form (`tools/check-form.py`): every request kind, bundles, art and new projects; no page errors; each ticket saved to `tests/tickets/` so wording changes show as diffs.
2. Tickets too long for a GitHub link: measure the "Open as GitHub issue" link and fall back to copy and paste past about 8,000 characters.
3. Common problems, part 1: the guide tab becomes one card per problem already met (can't push, two sessions on one branch, stacked pull requests, usage limit mid-task, out-of-date copy, old version still showing, repo moved).

## Where the rest lives

- `README.md`: every feature with dates and reasons, the full Rules, Road Map, Completed and References.
- `README-TEMPLATE.md`, `NOW-TEMPLATE.md`: the shape of every project's README and quick read.
