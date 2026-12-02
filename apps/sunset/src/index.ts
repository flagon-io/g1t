/**
 * g1t has ended, and as of December 1, 2026 its data is deleted. This
 * Worker is all that is left: a goodbye on g1t.sh and the hostnames the
 * other units had. Browsers get the page; git, the CLI, the API and MCP
 * clients get the same news as plain text.
 */

const ENDED = `g1t has shut down, and its repositories were deleted on December 1, 2026.
Nothing on g1t can be cloned or recovered.
Thank you for trying it. https://g1t.sh
`;

export default {
  async fetch(request) {
    const url = new URL(request.url);
    if (url.pathname === "/robots.txt") return plain("User-agent: *\nAllow: /\n", 200);
    if (!wantsPage(request)) return plain(ENDED, 410);
    return new Response(request.method === "HEAD" ? null : PAGE, {
      status: url.pathname === "/" ? 200 : 410,
      headers: { "content-type": "text/html; charset=utf-8", "cache-control": "public, max-age=3600" },
    });
  },
} satisfies ExportedHandler;

function wantsPage(request: Request): boolean {
  return (request.method === "GET" || request.method === "HEAD") && (request.headers.get("accept") ?? "").includes("text/html");
}

function plain(body: string, status: number): Response {
  return new Response(body, { status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}

const PAGE = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>g1t: goodbye</title>
<meta name="description" content="g1t has shut down. Thank you to everyone who tried it.">
<style>
  :root { color-scheme: light dark; --bg: #fafaf9; --fg: #1c1917; --muted: #57534e; --rule: #e7e5e4; }
  @media (prefers-color-scheme: dark) { :root { --bg: #0c0a09; --fg: #f5f5f4; --muted: #a8a29e; --rule: #292524; } }
  * { box-sizing: border-box; }
  body { margin: 0; background: var(--bg); color: var(--fg); font: 17px/1.6 system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { max-width: 600px; margin: 0 auto; padding: 96px 20px; }
  h1 { font-size: 32px; line-height: 1.2; margin: 0 0 24px; letter-spacing: -0.01em; }
  p { margin: 0 0 16px; }
  a { color: inherit; }
  .muted { color: var(--muted); }
  hr { border: 0; border-top: 1px solid var(--rule); margin: 40px 0 24px; }
</style>
</head>
<body>
<main>
<h1>Goodbye from g1t</h1>
<p>g1t was an experiment: a git platform for teams whose code is written by people and their coding agents together. It hosted repositories, showed who and what was working on each project, kept parallel work from colliding, and remembered why each change was made.</p>
<p>The experiment is over. g1t stopped taking changes on October 28, 2026, and on December 1, 2026 every repository and account on it was deleted. Nothing on g1t can be cloned or recovered, and nobody is being billed.</p>
<p>The code that ran g1t stays open source, MIT-licensed, at <a href="https://github.com/flagon-io/g1t">github.com/flagon-io/g1t</a>.</p>
<hr>
<p>Thank you to everyone who signed up, pushed code, filed bugs, and pointed their agents at it. Building it with you was the best part.</p>
<p class="muted">Flagon</p>
</main>
</body>
</html>
`;
