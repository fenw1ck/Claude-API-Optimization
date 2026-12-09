# Request Builder (Claude API optimization)

**Status:** In progress

A form that turns a request for any of fenw1ck's projects into a clear, structured brief for Claude. Clear briefs mean fewer clarifying questions, less re-reading and smaller jobs, so each request uses less API.

**Live site:** https://fenw1ck.github.io/Claude-API-Optimization/ (GitHub Pages, from `main`, `/ (root)`).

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

**References tab** (2 Dec 2026). The **References** tab lists every outside source the form relies on, what it is used for and its link, matching References below (Rule 5). The version stamp is shown at its foot.

**Quick read: NOW.md** (2 Dec 2026). Each project keeps a short `NOW.md` beside its README: the goal, the project's own rules and the **top five** Road Map items, on one screen. Tickets send Claude there first and to the README and notes (finished items, the whole checklist) only for the part the work touches, so catching up costs far less reading. The README stays the full record; whenever the top of its Road Map changes, `NOW.md`'s Next up is updated to match, never more than three. If a repo has no `NOW.md` yet, or it no longer matches the README, the ticket asks Claude to write it from [`NOW-TEMPLATE.md`](NOW-TEMPLATE.md). The file name is the `quick` field in `projects.json`.

Every ticket ends with **Before you start**. It names the project notes Claude should read first, tells Claude when to ask questions, and limits the change to the job size the form worked out (quick / normal / thorough).

**Questions (27 Nov 2026): ask when it saves rework.** The old line "Ask at most one question, and only if you are blocked" is gone. Every ticket now tells Claude to ask whenever an answer would save rework: before building something costly to redo (a map, an image, a layout, a look), when the request can be read more than one way, or when it needs permission (such as pushing to a repo). Questions come together at the start (for a bundle, for all its tickets), with choices where possible. Claude shouldn't ask what the notes, the code or a sensible default already answer, and if no one replies it takes the likeliest reading, says which, and carries on. Reason: a question up front costs far less than rebuilding a map or picture several times.

**Art is always saved in Art Assets.** Choosing "art" as the kind of content ticks Art Assets automatically, and the ticket tells Claude to build the art there and copy it into the other projects. With several projects ticked, the GitHub issue opens in Art Assets when art is involved, and otherwise in the first project ticked.

**Art requests are made here too** (25 Nov 2026). The Art Asset Builder was merged in and retired: whenever art is involved, a card asks its questions (where the art will be seen, look notes, states, repeating structure, variation). It looks the subject up in the Art Assets research library (by name, "Which one" or the summary), lets you choose to use the research as it is, fill its gaps or search deeper, and shows a live preview when the engine can already draw it, which may need no Claude at all. The answers go into the ticket as an **Art brief**. The library and the drawing programs (`core.js`, `plants.js`, `containers.js`, `research/index.json`) load from the Art Assets site, so they are always current. The old form is kept at https://fenw1ck.github.io/Art-Assets/builder-archive.html.

**Sources to treat as expert** (optional, every request) lists the books, sites or files Claude should trust over a web search; they go into the ticket under their own heading.

### Report relay

`relay/worker.js` is a Cloudflare Worker that files a ticket as a GitHub issue for someone without a GitHub account (3 Dec 2026). The form's **Send to the developer** button posts the ticket and its first picture to it; it stores the picture (Cloudflare KV, kept a year), opens the issue in the project's repo with a "bug" label and the picture shown, and answers with the issue's link. The button is hidden until `const RELAY` in `index.html` holds the Worker's address. The GitHub token lives only in the Worker, can only write issues, and only on the repos in `ALLOWED_REPOS`; only pages in `ALLOWED_ORIGINS` may send; 10 reports an hour from one address.

Setting it up (once, about 15 minutes):
1. **GitHub token.** github.com > Settings > Developer settings > Personal access tokens > Fine-grained tokens > Generate new token. Name: report relay. Expiration: up to a year. Repository access: Only select repositories: fenw1ck/euclid (and any other game that should take reports). Permissions > Repository permissions > Issues: Read and write. Nothing else. Generate, and copy the token.
2. **Cloudflare account.** Sign up free at dash.cloudflare.com.
3. **The Worker.** Workers & Pages > Create > Create Worker > name it `report-relay` > Deploy. Then Edit code: replace everything with `relay/worker.js` from this repo, and Deploy.
4. **Its storage.** Workers & Pages > KV (Storage & Databases) > Create a namespace called `report-shots`. Then in the Worker: Settings > Bindings > Add > KV namespace: variable name `SHOTS`, namespace `report-shots`.
5. **Its settings.** Worker > Settings > Variables and Secrets > Add: `GITHUB_TOKEN` as a Secret (paste the token); `ALLOWED_REPOS` = `fenw1ck/euclid`; `ALLOWED_ORIGINS` = `https://fenw1ck.github.io`; optional `LABELS` = `bug`. Deploy.
6. **Check it.** Open the Worker's address (like `https://report-relay.<your-name>.workers.dev`): it should say "Report relay: running." Send that address to Claude, who puts it in `const RELAY` (one line) so the button appears.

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
12. **NOW.md is the quick read.** One screen: the goal, this project's own rules and the top five Road Map items. Read it first; update its Next up whenever the top of the Road Map changes.

### README template
Every project follows [README-TEMPLATE.md](README-TEMPLATE.md): Overview (Goals, Rules, Wishlist, Files), Road Map (Pending, Next, Testing last), Completed, References. Tickets made here tell Claude to build a new project's README from it, and to fit an existing project's README to it before starting work.

### Wishlist
Projects that are wanted but are not a priority for this one.
- …

### Files
| File | Purpose |
| --- | --- |
| `index.html` | the whole page (no build step) |
| `README-TEMPLATE.md` | the README every project follows |
| `NOW.md` | this project's quick read: goal, rules, the top five Road Map items |
| `NOW-TEMPLATE.md` | the shape of a quick read, for any project |
| `projects.json` | the projects the form knows (Euclid game, Planting Guide, Art Assets, Free Data Library, Muscle Anatomy Trainer, Claude API Optimization, and "New project"): repo, site, quick read (`quick`), longer docs, areas, kinds of content. Edit it to add a project. |

Drafts are kept in your browser only.

## Road Map
New tasks go here before work starts (Rule 1).

### Pending
- [ ] **One scrollbar per screen** (8 Dec 2026, global UX rule): the form and the ticket no longer scroll separately (today the left form must be scrolled before Start Over on the right can be reached). Start Over appears at the top and at the bottom of the page.

### Next
- [ ] **Install as an app** (later, by the owner's choice on 2 Dec 2026: it stays just before Testing and new tasks go above it; nothing depends on it yet): Settings lets the user download the form as an app (manifest and icons, an offline copy that updates itself, an Install button, Add to Home Screen steps for iPhone).
- [ ] **Testing** (always last): every field and both ticket kinds checked on a computer and a simulated phone; then **Ready for Testing**.

## Completed

### December 2026
- [x] 8 Dec 2026: NOW.md's Next up holds up to **five** Road Map items, not three (owner). Changed in the ticket text the form writes, `NOW-TEMPLATE.md`, `README-TEMPLATE.md`, this README and NOW.md. Checked: `grep` finds no "top three" left; the ticket text in index.html reads "top five unticked items, never more". Version 2026-12-08.1.
- [x] 3 Dec 2026: Reports from a game's report-a-problem button. `?bug=<project>&what=&info=&from=` with the screen picture in the hash (`#img=data:…`, the same hand-off as the art library's Edit) fills a "Something is broken" ticket: the project, a summary from the reporter's words, the details as steps, where (lock, room, screen), device, what happens, the picture as an attached file and the page as a link. The reporter then opens it as a GitHub issue in the project's repo. First user: Euclid's 🐞 button (fenw1ck/euclid, game/bugreport.js). Checked on a simulated iPhone 14 with a real report from the game: ticket Ready, picture attached, issue link to fenw1ck/euclid. Version 2026-12-03.1.
- [x] 3 Dec 2026: The report relay (`relay/worker.js`, README "Report relay") and the form's **Send to the developer** button: files the ticket as a GitHub issue with a "bug" label and its picture, for testers without a GitHub account. Checked: the Worker's logic in Node with GitHub and storage stood in (issue filed with label and picture, picture served, other repos, other pages, empty titles and an 11th report in an hour refused, CORS answered); the button on a simulated iPhone 14 with the relay stood in (sends the repo, title, ticket and picture; shows the issue's link). Set up by the owner on 3 Dec 2026 at https://lively-unit-062b.sarah-haley-christian.workers.dev (answers "Report relay: running."); its address is in `const RELAY`. Version 2026-12-03.3.
- [x] 2 Dec 2026: **References tab** (`#references`): every outside source the form relies on, what it is used for and its link, the same list as References below (Rule 5). References grew from two sources to ten, each link checked. The page now has a version stamp (`<meta name="version">`, shown on the References tab), changed with every code change (Rule 11). Tabs now also open from a link to a heading inside them (for example `#cant-push` opens *Getting the work back*). Checked: each tab opens from its link and from the address bar, the form returns on *Request Builder*, the table stacks on a phone-width screen, no page errors.
- [x] 2 Dec 2026: GitHub Pages turned on by the owner (Deploy from a branch, `main`, `/ (root)`), so the live site publishes on every merge.
- [x] 2 Dec 2026: Quick read, `NOW.md` (NOW-TEMPLATE.md), fitted to the README template as its one-screen summary and Rule 12. Tickets send Claude to `NOW.md` first and to the README and notes only as needed; `NOW.md` written for this repo and, by pull request, for euclid, Planting-Guide, Art-Assets, Free-Data-Library and Muscle_Anatomy_Trainer. Checked: tickets for an existing and a new project show the new lines; no page errors.
- [x] 2 Dec 2026: README template (README-TEMPLATE.md), distilled from the Euclid game: Overview with Goals, Rules, Wishlist and Files; Road Map with Pending and Testing last; Completed; References. Rules: Road Map first and Completed last, always name the next step, accuracy not opinion, research with experts, cite every reference (a References tab in every tool), pull requests with .md and .html, Pending means outside help, ask when it saves rework, testing last, notes are the memory, a new stamp for new code. Tickets now tell Claude to build a new project's README from the template and to fit an existing one to it first, and that the README Rules apply. This README was fitted to it. Checked: the form's tickets for an existing project and a new project show the new lines; no page errors.

## References
The same list is on the form's **References** tab (`#references`, Rule 5); change both together.

| Source | What it is used for | Link |
|---|---|---|
| GitHub Docs: REST API endpoints for issues | Listing a project's open pull requests and issues (one call per repo: the API counts every pull request as an issue) | https://docs.github.com/en/rest/issues/issues |
| GitHub Docs: Rate limits for the REST API | The 60-an-hour limit for pages that aren't signed in, so the form checks each repo once per visit | https://docs.github.com/en/rest/using-the-rest-api/rate-limits-for-the-rest-api |
| GitHub Docs: Creating an issue (from a URL query) | **Open as GitHub issue**, with the title and ticket filled in | https://docs.github.com/en/issues/tracking-your-work-with-issues/using-issues/creating-an-issue |
| GitHub Docs: Configuring a publishing source for GitHub Pages | The Pages steps in *Getting the work back* and the live site | https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site |
| Claude help: GitHub integration | Connecting Claude to GitHub, in *Getting the work back* | https://claude.com/docs/connectors/github |
| MDN: Clipboard write() method | The **Copy image** button for attached screenshots | https://developer.mozilla.org/en-US/docs/Web/API/Clipboard/write |
| Art Assets library | The art research and drawing programs the art card loads (`core.js`, `plants.js`, `containers.js`, `research/index.json`) | https://fenw1ck.github.io/Art-Assets/ |
| Art Asset Builder (archived) | The old art form whose questions the art card took over | https://fenw1ck.github.io/Art-Assets/builder-archive.html |
| Google Fonts: Sora | Headings | https://fonts.google.com/specimen/Sora |
| Google Fonts: Figtree | Body text | https://fonts.google.com/specimen/Figtree |
