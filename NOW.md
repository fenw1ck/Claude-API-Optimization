# NOW: Claude API Optimization (Request Builder)

The quick read: a one-screen summary of README.md. Read this first; open the README only for the part your work touches.

Updated: 8 Dec 2026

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
- Every outside source goes in README.md's References and on the form's References tab together; every code change bumps the version stamp (`<meta name="version">`).

## Next up (at most three)

The top of README.md's Road Map.

New tasks go above Install as an app, which waits until near the end (owner's choice, 2 Dec 2026).

1. One scrollbar per screen; Start Over at the top and bottom of the page.
2. Install as an app (later): manifest and icons, an offline copy that updates itself, an Install button, Add to Home Screen steps for iPhone.
3. Testing: every field and both ticket kinds on a computer and a simulated phone; then the status becomes Ready for Testing.

## Where the rest lives

- `README.md`: every feature with dates and reasons, the full Rules, Road Map, Completed and References.
- `README-TEMPLATE.md`, `NOW-TEMPLATE.md`: the shape of every project's README and quick read.
