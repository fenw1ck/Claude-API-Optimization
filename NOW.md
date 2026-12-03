# NOW: Claude API Optimization (Request Builder)

The quick read. Read this first; open README.md only for the part your work touches.

Updated: 2 Dec 2026

## Goal

A form that turns a request for any of fenw1ck's projects into a clear, structured ticket for Claude, so each job needs fewer questions, less re-reading and less API.

## Rules

- The whole page is `index.html` with no build step; the projects it knows are in `projects.json` (add a project there).
- The form sizes the job (Quick, Normal, Thorough) from the "Done when" lines, extra projects and bundle parts. Nobody picks it by hand.
- Art is always built and saved in Art Assets, then copied into other projects.
- Tickets tell Claude to ask when an answer saves rework (costly builds, two readings, permission), all at the start, with choices. If no one replies, take the likeliest reading, say which, and carry on.
- Every ticket sends Claude to the project's `NOW.md` first and to the long notes only as needed.
- Drafts and remembered answers stay in the visitor's browser.
- Write ticket wording short and plain, as instructions to Claude.

## Next up (at most three)

1. Write a `NOW.md` in each project repo from its notes, using `NOW-TEMPLATE.md`: euclid, Planting-Guide, Art-Assets, Free-Data-Library, Muscle_Anatomy_Trainer. Done when each repo has one under about 40 lines.
2. (Owner to add the next step.)

## Where the rest lives

- `README.md`: every feature, with dates and reasons.
- `NOW-TEMPLATE.md`: the shape of a quick read for any project.
