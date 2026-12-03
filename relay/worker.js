/* Report relay (3 Dec 2026): a Cloudflare Worker that files a ticket as a GitHub issue for someone without a GitHub
   account. The Request Builder's "Send to the developer" button posts here; the game's report-a-problem button leads
   there. Setup steps: README.md, "Report relay".

   POST /report  {repo, title, body, img?}   ->  {ok, url, number}   (img: a data:image/... picture, at most about 2 MB)
   GET  /shot/<id>                             ->  the picture, so the issue can show it
   Settings (Worker > Settings > Variables and Secrets):
     GITHUB_TOKEN     secret: a fine-grained token with only "Issues: Read and write" on the repos below
     ALLOWED_REPOS    e.g. fenw1ck/euclid,fenw1ck/Planting-Guide   (reports for any other repo are refused)
     ALLOWED_ORIGINS  e.g. https://fenw1ck.github.io                (pages that may send; others are refused)
     LABELS           e.g. bug,from-tester                           (optional; default "bug")
   Binding: a KV namespace bound as SHOTS (pictures, kept a year; and a count of reports per address per hour).
   Guards: only the allowed pages and repos; 10 reports an hour from one address; title 200 and body 60 000 characters;
   pictures only as images, about 2 MB. The token never leaves the Worker. */
export default {
  async fetch(req, env) {
    const origins = (env.ALLOWED_ORIGINS || "https://fenw1ck.github.io").split(",").map(s => s.trim()).filter(Boolean);
    const origin = req.headers.get("Origin") || "";
    const cors = {
      "Access-Control-Allow-Origin": origins.includes(origin) ? origin : origins[0],
      "Access-Control-Allow-Methods": "POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type",
      "Vary": "Origin",
    };
    const json = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...cors, "Content-Type": "application/json" } });
    const url = new URL(req.url);

    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method === "GET" && url.pathname.startsWith("/shot/")) {
      const id = url.pathname.slice(6);
      if (!/^[a-f0-9]{20}$/.test(id)) return new Response("Not found", { status: 404 });
      const pic = await env.SHOTS.get("shot:" + id, { type: "arrayBuffer" });
      if (!pic) return new Response("Not found", { status: 404 });
      return new Response(pic, { headers: { "Content-Type": "image/jpeg", "Cache-Control": "public, max-age=31536000" } });
    }
    if (req.method === "GET" && url.pathname === "/") return new Response("Report relay: running.", { headers: cors });
    if (req.method !== "POST" || url.pathname !== "/report") return json({ error: "Not found." }, 404);
    if (!origins.includes(origin)) return json({ error: "This page may not send reports." }, 403);
    if (!env.GITHUB_TOKEN) return json({ error: "The relay has no GitHub token yet." }, 500);

    /* at most 10 reports an hour from one address */
    const ip = req.headers.get("CF-Connecting-IP") || "unknown";
    const hk = "rate:" + ip + ":" + Math.floor(Date.now() / 3600e3);
    const n = +((await env.SHOTS.get(hk)) || 0);
    if (n >= 10) return json({ error: "Too many reports from here this hour. Please try again later." }, 429);
    await env.SHOTS.put(hk, String(n + 1), { expirationTtl: 3700 });

    let d;
    try { d = await req.json(); } catch { return json({ error: "That report could not be read." }, 400); }
    const repos = (env.ALLOWED_REPOS || "").split(",").map(s => s.trim()).filter(Boolean);
    if (!repos.includes(d.repo)) return json({ error: "Reports for that project are not accepted." }, 400);
    const title = String(d.title || "").replace(/\s+/g, " ").trim().slice(0, 200);
    let body = String(d.body || "").slice(0, 60000);
    if (!title) return json({ error: "The report needs a title." }, 400);

    if (typeof d.img === "string" && /^data:image\/(jpeg|png|webp);base64,/.test(d.img)) {
      const b64 = d.img.slice(d.img.indexOf(",") + 1);
      if (b64.length > 2.8e6) return json({ error: "The picture is too big." }, 413);
      const bin = Uint8Array.from(atob(b64), c => c.charCodeAt(0));
      const id = crypto.randomUUID().replace(/-/g, "").slice(0, 20);
      await env.SHOTS.put("shot:" + id, bin, { expirationTtl: 60 * 60 * 24 * 365 });
      body += `\n\n## Screenshot\n![The screen when the report was made](${url.origin}/shot/${id})\n`;
    }
    body += `\n\n<sub>Sent without a GitHub account, through the report relay, from ${origin}.</sub>`;

    const r = await fetch(`https://api.github.com/repos/${d.repo}/issues`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${env.GITHUB_TOKEN}`,
        "Accept": "application/vnd.github+json",
        "X-GitHub-Api-Version": "2022-11-28",
        "User-Agent": "fenw1ck-report-relay",
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, body, labels: (env.LABELS || "bug").split(",").map(s => s.trim()).filter(Boolean) }),
    });
    if (!r.ok) return json({ error: `GitHub refused the issue (${r.status}).`, detail: (await r.text()).slice(0, 300) }, 502);
    const issue = await r.json();
    return json({ ok: true, url: issue.html_url, number: issue.number });
  },
};
