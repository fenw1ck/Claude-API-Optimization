# Request Builder (Claude API optimization)

**Status:** In progress

A form that turns a request for any of fenw1ck's projects into a clear, structured brief for Claude. Clear briefs mean fewer clarifying questions, less re-reading and smaller jobs, so each request uses less API.

**Live site:** https://fenw1ck.github.io/Claude-API-Optimization/ (once Pages is on: Settings → Pages → Deploy from a branch → `main`, `/ (root)`).

## Overview

### How it works
1. **Fill in the order.**
   - Required: the project or projects (tick every one the work touches), the kind of request (something broken, a feature, new content, research, a question) and a one-sentence summary.
   - Each kind then asks for its own details: steps to reproduce, "done when", the source to follow, how deep to research.
2. **Fix what the ticket flags.** The ticket checks itself as you type:
   - required fields;
   - a summary that is too short or too long, or looks like two requests;
   - vague words like "fix it" or "make it better";
   - bug steps written on one line;
   - a missing finish line.
3. **Copy the ticket, or open it as a GitHub issue** in that project's repo (pre-filled).

**Size check, reused answers, files, and getting the work back** (25 Nov 2026).
- **The form sizes the job, not you** (25 Nov 2026, replaces the old Size check): step 5 is now **Extras** and has no job-size choice. The form counts the "Done when" lines of every ticket in the bundle together, plus extra projects, bundle parts, art and a long description (`sizeOf`), and writes Quick, Normal or Thorough into the ticket's Effort line with the reasons. People tend to underestimate; the count doesn't.
- **From the Art Assets Game engine tab** (25 Nov 2026): **Edit this part** opens the form with `?engine=<part>&name&what&params&from`. The form ticks the Euclid game and Art Assets, picks **Change or add a feature**, writes "Improve the game engine: <part>" and the part's current rules and settings into *What should happen*, picks the area *Game engine (engine.js, engine.html)* and links back. The art card stays hidden for these (`A.engine`), because Art Assets is ticked for engine.js, not for art. projects.json gained engine areas for both projects.
- **From the Art Assets library** (25 Nov 2026): its **Edit this art** opens this form with `?improve=<id>&title=<name>&from=<library link>#img=<PNG data URL>`; the form fills an Improve ticket, puts the library link in Links and attaches the picture under Screenshots and files.
  - Since the library was organised (25 Nov 2026), Edit also sends `entry` (the card's own research entry, which the art card then uses even when the name doesn't match), `parent` (the nearest entry, preselected as "File it under" when the piece has none), `branch`, `tags` and `drawn`. The art card shows them under **From the library card**, and the Art brief adds *Where it lives*, *Tags* and *Drawn now by* lines.
- **Reused answers:** copying or opening a ticket saves each project's job size, area, things to leave alone and expert sources (in the browser); ticking the project later fills the empty ones and says which. Every ticket also tells Claude that the project's notes are its memory and to record lasting decisions there.
- **Something is broken** has a **Where exactly** field. Step 5 has a drag-and-drop area for screenshots and documents (listed on the ticket; drag them into the GitHub issue or paste them into the chat; images have a Copy button). Links are checked as web addresses, and a bad one holds the ticket.
- Step 6, **How do you want the work back?** (pull request, straight to main, files to download, a published page, or the reply; formats; where it goes) is written into every ticket and remembered for every project unless unticked. The **Getting the work back** tab (`#guide`) explains each way, the one-time setup (connecting GitHub, turning on Pages) and common mistakes. Since 27 Nov 2026 it also has **When Claude can't push or open the pull request** (`#cant-push`): the session gives Claude write access only when the person asks in their own words, not in a pasted ticket, so the fix is one typed line of permission. Then come reconnecting GitHub and the GitHub App, organization repos, and applying the patch by hand.

**Art that needs no Claude, and art carried over** (25 Nov 2026). In the art card, **Claude can leave the art alone** turns the Art brief into one line saying the art is covered; when the ticket asked for nothing but that art, the meter says **No ticket needed**. The Art brief now names the research file and the program that draws it. The art on a copied or opened ticket is remembered in the browser; on the next ticket, **Keep the art from the last ticket on this one** adds it (name, research file, drawing program, where it is seen) under *Art from the last ticket*. The **Improve this art** button on a card in the Art Assets library ([builder-archive.html](https://fenw1ck.github.io/Art-Assets/builder-archive.html), Research library tab) opens this form with an "Improve the … art" ticket already started (`?improve=<id>&title=<title>`).

**Bundles: one task, several tickets** (25 Nov 2026). Under the main request, **This project needs art** adds a *New art* card (what it is, where it will be seen, look notes, states, done when; it checks the research library as you type) and becomes **Add more art**; **And another thing** adds any other kind of request (kind, one sentence, details, done when). Each card is its own ticket that shares everything else on the form: projects, area, job size, sources, things to leave alone, notes to read. The copy box then holds the whole bundle: the shared context once, then *Ticket 1 of n*, *Ticket 2 of n*… with an instruction to do them in order, one at a time. **Open as GitHub issue** opens the bundle as one issue; under the ticket, each part also has its own issue link (art parts open in Art Assets), with a line naming the other tickets in the bundle. Parts are saved in the draft; with no parts the ticket is exactly as before.

**What's already open** (25 Nov 2026). Ticking a project lists its open pull requests and issues under the project chips (Art Assets too when art is involved), straight from GitHub's public API: one check per repo per visit, within GitHub's 60-an-hour limit for pages that aren't signed in. Open pull requests also go into the ticket's **Before you start**, telling Claude to branch from one if the work builds on it, and the ticket flags them so you can merge first.

**Quick read: NOW.md** (2 Dec 2026). Each project keeps a short `NOW.md` beside its README: the goal, the project's own rules and the **top three** Road Map items, on one screen. Tickets send Claude there first and to the README and notes (finished items, the whole checklist) only for the part the work touches, so catching up costs far less reading. The README stays the full record; whenever the top of its Road Map changes, `NOW.md`'s Next up is updated to match, never more than three. If a repo has no `NOW.md` yet, or it no longer matches the README, the ticket asks Claude to write it from [`NOW-TEMPLATE.md`](NOW-TEMPLATE.md). The file name is the `quick` field in `projects.json`.

Every ticket ends with **Before you start**. It names the project notes Claude should read first, tells Claude when to ask questions, and limits the change to the job size the form worked out (quick / normal / thorough).

**Questions (27 Nov 2026): ask when it saves rework.** The old line "Ask at most one question, and only if you are blocked" is gone. Every ticket now tells Claude to ask whenever an answer would save rework: before building something costly to redo (a map, an image, a layout, a look), when the request can be read more than one way, or when it needs permission (such as pushing to a repo). Questions come together at the start (for a bundle, for all its tickets), with choices where possible. Claude shouldn't ask what the notes, the code or a sensible default already answer, and if no one replies it takes the likeliest reading, says which, and carries on. Reason: a question up front costs far less than rebuilding a map or picture several times.

**Art is always saved in Art Assets.** Choosing "art" as the kind of content ticks Art Assets automatically, and the ticket tells Claude to build the art there and copy it into the other projects. With several projects ticked, the GitHub issue opens in Art Assets when art is involved, and otherwise in the first project ticked.

**Art requests are made here too** (25 Nov 2026). The Art Asset Builder was merged in and retired: whenever art is involved, a card asks its questions (where the art will be seen, look notes, states, repeating structure, variation). It looks the subject up in the Art Assets research library (by name, "Which one" or the summary), lets you choose to use the research as it is, fill its gaps or search deeper, and shows a live preview when the engine can already draw it, which may need no Claude at all. The answers go into the ticket as an **Art brief**. The library and the drawing programs (`core.js`, `plants.js`, `containers.js`, `research/index.json`) load from the Art Assets site, so they are always current. The old form is kept at https://fenw1ck.github.io/Art-Assets/builder-archive.html.

**Sources to treat as expert** (optional, every request) lists the books, sites or files Claude should trust over a web search; they go into the ticket under their own heading.

### Rules
Claude follows these on every task in this project.

1. **The Road Map comes first.** Step one of any task is writing it into the Road Map below, before any work starts. The last step is ticking it, moving it to Completed with the date (newest first) and taking it off the Road Map.
2. **Always say what's next.** At the end of every piece of work, and as the last thing said whenever we work on this project, name the next step of the Road Map: the next unticked items from the top, about one session's worth.
3. **Accuracy, not opinion.** State what the sources and the tests show. Where a judgement can't be avoided, say it is one and give the reason. Never fill a gap from memory: look it up or ask.
4. **Research with experts.** Before building anything that rests on facts (a subject, a standard, a method), find who the experts are and what they say: primary texts, standards bodies, peer-reviewed work, recognised practitioners. Prefer the sources listed under References; add any new expert source there.
5. **Cite every reference.** Every outside fact, quote, image, data set or method is listed under References below, and the tool itself has a **References** tab that shows the same list to its users.
6. **Delivery.** Work arrives as a **pull request on GitHub**. Documents are **Markdown (.md)**; pages and tools are **HTML (.html)**, one self-contained page where possible. Small steps: one task per pull request, stacked when one builds on another.
7. **Pending means outside help.** A task that needs something only a person or another party can give (a real device, an account, a permission, a decision, a file) goes under **Pending**, saying exactly what is needed.
8. **Ask when it saves rework.** Questions come together at the start, with choices where possible, when an answer would save rebuilding something. Otherwise take the likeliest reading, say which, and carry on.
9. **Testing is always last.** Every task ends with a check (open it, run it, look at it), and the Road Map always ends with Testing. Say what was checked and how.
10. **The notes are the memory.** Claude keeps no memory between sessions: lasting decisions go in NOTES.md (or this README), so nothing is worked out twice.
11. **New version, new stamp.** When code changes, change the version stamp, so browsers and installed apps fetch the new copy.
12. **NOW.md is the quick read.** One screen: the goal, this project's own rules and the top three Road Map items. Read it first; update its Next up whenever the top of the Road Map changes.

### README template
Every project follows [README-TEMPLATE.md](README-TEMPLATE.md): Overview (Goals, Rules, Wishlist, Files), Road Map (Pending, Next, Testing last), Completed, References. Tickets made here tell Claude to build a new project's README from it, and to fit an existing project's README to it before starting work.

### Wishlist
Projects that are wanted but are not a priority for this one.
- A scheduled weekly check across every repo (links, README template, `NOW.md` at three items or fewer) that opens one housekeeping ticket with what it found.
- Tickets for other tools than GitHub (for example, a plain Markdown file for a project kept elsewhere).
- Usage after the fact: paste a session's usage report and the form says which fields would have saved the most.

### Files
| File | Purpose |
| --- | --- |
| `index.html` | the whole page (no build step) |
| `README-TEMPLATE.md` | the README every project follows |
| `NOW.md` | this project's quick read: goal, rules, the top three Road Map items |
| `NOW-TEMPLATE.md` | the shape of a quick read, for any project |
| `projects.json` | the projects the form knows (Euclid game, Planting Guide, Art Assets, Free Data Library, Muscle Anatomy Trainer, Claude API Optimization, and "New project"): repo, site, quick read (`quick`), longer docs, areas, kinds of content. Edit it to add a project. |

Drafts are kept in your browser only.

## Road Map
New tasks go here before work starts (Rule 1). Top to bottom is the order of work. Each item is one pull request; **Done when** is its finish line. Tags: **[Form]** the form and its tickets, **[Guide]** common problems, **[Tools]** tools for repetitive tasks.

The order follows the goal (less API per request): first a way to test the form, so every later change is checked by a script instead of by hand; then the gaps that cost the most rework today; then tools that turn repeated work into one click.

### Pending
- [ ] Turn on GitHub Pages if it is not on yet (Settings → Pages → Deploy from a branch → `main`, `/ (root)`): needs the owner. Claude can't check it from a session (GitHub's Pages API is blocked there).
- [ ] Merge PR #12 (quick read) before the five `NOW.md` pull requests in the other repos: needs the owner.

### Next

**1. Foundations**
- [ ] **[Form] A test script for the form** (`tools/check-form.py`, Playwright). It fills the form for every request kind, one project and several, a new project, a bundle and an art ticket, and checks: no page errors, every required section present (*Before you start*, *Done when* where asked, Effort), the readiness meter right for empty and filled forms. Saves each ticket to `tests/tickets/*.md` so a change to the wording shows up as a diff. **Done when** it runs in one command and fails on a broken ticket.
- [ ] **[Form] Tickets too long for a GitHub link.** "Open as GitHub issue" puts the whole ticket in the address, and a long bundle can pass GitHub's limit (about 8,000 characters) and fail with an error page. Measure the link; when too long, copy the ticket and open a blank issue with "Paste the ticket here" as the body. **Done when** a 6-part bundle opens an issue that works.
- [ ] **[Guide] Common problems, part 1: the ones already met.** Turn the **Getting the work back** tab into **Common problems**, one card per problem: what you see, why it happens, the fix, and how the form now prevents it. Each card has its own link (`#p-<name>`). Start with the problems these projects have actually hit:
  - Claude can't push or open the pull request (moved from today's section).
  - Two sessions work on one branch, and a merge quietly drops one side's changes (PR #12, 2 Dec 2026).
  - Stacked pull requests: merging out of order, and a pull request whose base was merged.
  - The usage limit ends a session part way (Euclid's Batch 7 was lost, 22 Nov 2026): commit early, small pull requests, a resume ticket.
  - Claude works from an out-of-date copy (Euclid, 22 Nov 2026): always clone fresh; never upload old files over new ones.
  - The site or a phone still shows the old version: the build stamp, the service worker, a hard reload.
  - "This repository moved": a renamed repo still works, but update `projects.json`.

  **Done when** every card has all four parts and a working link, and the old `#guide` and `#cant-push` links still land in the right place.

**2. Sturdier forms**
- [ ] **[Form] Ticket size meter.** Count the ticket's words and estimate its tokens; show which section is biggest; flag a ticket over about 900 words, with the way to cut it (split into a bundle, link a file instead of pasting it). **Done when** the meter shows on every ticket and the flag fires on a long one.
- [ ] **[Form] Better "Done when" checks.** Flag finish lines that can't be checked ("looks good", "works well", "is better") and suggest a checkable form ("shows on a 390 px phone without scrolling"). Flag research with no depth and a bug on a phone with no device. **Done when** each new check has a passing and a failing case in the test script.
- [ ] **[Form] Already asked?** Compare the summary with the open issues and pull requests the form already loads, and flag a likely duplicate ("looks like #23: …") with its link. **Done when** a summary that repeats an open issue's title is flagged.
- [ ] **[Form] Safe drafts and ticket history.** Version the saved draft (`rb-draft` v2) with a migration from v1, so a change to the form can't break someone's draft; a damaged draft starts a clean form instead of a broken page. Keep the last ten copied or opened tickets under **Recent tickets**, each one click to copy again or reopen in the form. **Done when** a deliberately damaged draft loads a clean form, and a ticket from history reopens with every field filled.
- [ ] **[Form] Sturdy project list.** Check `projects.json` when it loads (each project has a repo, docs and `quick`); show a clear warning for a bad entry instead of failing; keep a built-in copy for when the file can't be fetched. Show when the open pull request list was last checked, and say so plainly when GitHub's 60-an-hour limit is reached. **Done when** a broken `projects.json` and an offline load both still give a working form.
- [ ] **[Form] Phone and keyboard pass.** Every control reachable and visible by keyboard; chips and the drop area read correctly by a screen reader; the whole form usable at 360 px wide. **Done when** the test script fills a ticket using the keyboard only, at 360 px.

**3. Tools for repetitive tasks**
- [ ] **[Tools] Next-step ticket.** Ticking a project reads its `NOW.md` from GitHub and offers its Next up items as buttons; one tap fills a ticket for that step (summary, area, done when, the project's remembered answers). **Done when** each project with a `NOW.md` offers its steps, and a project without one offers "Write NOW.md".
- [ ] **[Tools] Resume ticket.** A new kind, **Pick up where it stopped**: the branch or pull request link, what was finished and what is left. The ticket tells Claude to read the branch and its diff, not redo finished work, and to commit after each step. **Done when** the kind exists, is in the test script, and the usage-limit card links to it.
- [ ] **[Tools] Review ticket.** A new kind, **Check a pull request**: the link, what to look at (correctness, the README Rules, does it match the ticket), and whether to fix or only comment. **Done when** the kind exists and is in the test script.
- [ ] **[Tools] Saved templates.** Save a filled form as a named template with blanks (`{batch}`, `{plant}`), for work that repeats: "Check propositions {batch} against Fitzpatrick", "Check {plant}'s values against the sources", "Add pronunciation fixes for {words}". Filling a template asks only for its blanks. **Done when** a template can be saved, renamed, deleted, exported and imported as a file, and filled in one step.
- [ ] **[Tools] Batch maker.** One template and a list (propositions 1.25–1.36, ten plants, a list of links) make a bundle, split into tickets of at most three items each, the most one session can do well. **Done when** a list of twelve gives four tickets in one bundle, each opening as its own issue.
- [ ] **[Tools] Housekeeping, one click per project.** Ready-made tickets for upkeep: fit the README to the template, refresh `NOW.md`, check every link, change the build stamp, move finished Road Map items to Completed. **Done when** each is a preset that fills a ticket for any ticked project.
- [ ] **[Tools] Projects tab.** One page across every project: its Next up (from `NOW.md`), open pull requests in the order to merge them (a stacked one after its base), whether its README follows the template, and when it last changed. Each row opens the matching next-step or housekeeping ticket. **Done when** every project in `projects.json` has a row and the merge order is right for stacked pull requests.

**4. Common problems, part 2**
- [ ] **[Guide] Where the usage goes.** A short, plain card on what costs the most in a session: every turn re-reads the whole conversation; large files, images and long tickets; repeated searches; asking again what the notes already answer. Each point says which field of the form reduces it. Sources from Anthropic's own documentation, listed under References. **Done when** each claim has a source and each point names a form field.
- [ ] **[Guide] More problems.** Cards for: Claude asks too many questions, or none; Claude does more than asked (scope creep); a long chat gets slow, so start a fresh one with a resume ticket; a pasted ticket doesn't give permission to push; `NOW.md` and the README disagree; a GitHub Pages build fails. **Done when** each has all four parts.
- [ ] **[Guide] Search and report.** A search box over the cards, and **Report a problem**, which opens a ticket that adds a new card. **Done when** search finds a card by any word in it and the report opens a ready ticket.

**5. Finish**
- [ ] **References tab**: a tab in the form listing every source (Rule 5), the same list as References below.
- [ ] **Install as an app**: Settings lets the user download the form as an app (manifest and icons, an offline copy that updates itself, an Install button, Add to Home Screen steps for iPhone).
- [ ] **Testing** (always last): the test script passes; every field, every request kind and every tool checked on a computer and a simulated phone; then **Ready for Testing**.

## Completed

### December 2026
- [x] 2 Dec 2026: Road Map developed: five stages (foundations; sturdier forms; tools for repetitive tasks; common problems; finish), each item one pull request with a finish line, ordered by what saves the most rework first. Checked: the Road Map's top three match `NOW.md`'s Next up.
- [x] 2 Dec 2026: Quick read, `NOW.md` (NOW-TEMPLATE.md), fitted to the README template as its one-screen summary and Rule 12. Tickets send Claude to `NOW.md` first and to the README and notes only as needed; `NOW.md` written for this repo and, by pull request, for euclid, Planting-Guide, Art-Assets, Free-Data-Library and Muscle_Anatomy_Trainer. Checked: tickets for an existing and a new project show the new lines; no page errors.
- [x] 2 Dec 2026: README template (README-TEMPLATE.md), distilled from the Euclid game: Overview with Goals, Rules, Wishlist and Files; Road Map with Pending and Testing last; Completed; References. Rules: Road Map first and Completed last, always name the next step, accuracy not opinion, research with experts, cite every reference (a References tab in every tool), pull requests with .md and .html, Pending means outside help, ask when it saves rework, testing last, notes are the memory, a new stamp for new code. Tickets now tell Claude to build a new project's README from the template and to fit an existing one to it first, and that the README Rules apply. This README was fitted to it. Checked: the form's tickets for an existing project and a new project show the new lines; no page errors.

## References
| Source | What it is used for | Link |
|---|---|---|
| GitHub REST API (public, unauthenticated) | Listing a project's open pull requests and issues | https://docs.github.com/en/rest |
| Art Assets library | The art research and drawing programs the art card loads | https://fenw1ck.github.io/Art-Assets/ |
