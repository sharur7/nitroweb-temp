// Branded gateway error pages served by the Cloudflare Worker when the Next.js
// container cannot answer (cold start failure, crash, redeploy, timeout).
// Copy mirrors lib/error-catalog.ts — keep the two in sync.

const DOCS = "https://docs.nitrostack.ai";
const DISCORD = "https://discord.gg/QkYesRzU4r";

const ENTRIES = {
  502: {
    name: "Bad Gateway",
    headline: "We could not reach the server behind this page",
    summary:
      "Our edge received an invalid response from the upstream server, usually while it is starting or redeploying.",
    resolution: [
      "Wait 10 to 30 seconds and refresh. A new deployment or a cold start usually clears this.",
      "If you are hitting your own MCP server on NitroCloud, check its deployment logs for a crash on boot or a wrong PORT.",
      "Make sure your server listens on the port NitroCloud expects and responds to health checks.",
      "Still failing after a few minutes? Tell us on Discord with the URL and time.",
    ],
    docsHref: `${DOCS}/docs/deployment/cloud`,
    docsLabel: "Deploying to NitroCloud",
  },
  503: {
    name: "Service Unavailable",
    headline: "This service is temporarily unavailable",
    summary: "The server is overloaded, scaling up, or down for maintenance.",
    resolution: [
      "Retry in a few seconds. Scale-to-zero services can take a moment to wake.",
      "If this is your NitroCloud deployment, check instance limits and recent deploys.",
      "Set a minimum instance count to avoid cold starts on production traffic.",
    ],
    docsHref: `${DOCS}/docs/deployment/cloud`,
    docsLabel: "Deploying to NitroCloud",
  },
  504: {
    name: "Gateway Timeout",
    headline: "The upstream server took too long to answer",
    summary: "Our edge waited for the server, but it did not respond in time.",
    resolution: [
      "Retry the request.",
      "If a tool call is slow, stream partial results or move long work to a background job.",
      "Check your deployment logs for slow downstream APIs or database queries.",
    ],
    docsHref: `${DOCS}/docs/troubleshooting`,
    docsLabel: "Troubleshooting guide",
  },
};

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

function wantsHtml(request) {
  const accept = request.headers.get("accept") || "";
  const path = new URL(request.url).pathname;
  return accept.includes("text/html") && !path.startsWith("/api/");
}

export function gatewayErrorResponse(request, status, requestId) {
  const code = ENTRIES[status] ? status : 502;
  const e = ENTRIES[code];
  const headers = {
    "cache-control": "no-store",
    "retry-after": "15",
    "x-nitro-error": String(code),
  };

  if (!wantsHtml(request)) {
    return new Response(
      JSON.stringify(
        {
          error: { code, name: e.name, message: e.summary },
          resolution: e.resolution,
          docs: e.docsHref,
          support: DISCORD,
          request_id: requestId || null,
        },
        null,
        2,
      ),
      { status: code, headers: { ...headers, "content-type": "application/json; charset=utf-8" } },
    );
  }

  const steps = e.resolution.map((s) => `<li>${esc(s)}</li>`).join("");
  const html = `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<title>${code} ${esc(e.name)} · NitroStack</title>
<style>
:root{color-scheme:dark}
body{margin:0;background:#0a0b0f;color:#e8e8ea;font-family:Poppins,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
main{max-width:680px;margin:0 auto;padding:96px 24px}
.pill{display:inline-block;border:1px solid #2a2d35;border-radius:999px;padding:8px 18px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;font-size:13px;color:#187CF4}
h1{font-size:40px;line-height:1.1;margin:24px 0 12px}
p{color:#a1a1aa;line-height:1.6}
.card{margin-top:32px;border:1px solid #2a2d35;border-radius:16px;padding:24px;background:#111318}
h2{font-size:12px;letter-spacing:.18em;text-transform:uppercase;color:#71717a;margin:0 0 12px}
ol{margin:0;padding-left:20px;line-height:1.8}
.id{font-family:ui-monospace,monospace;font-size:12px;color:#a1a1aa;margin-top:16px}
.row{display:flex;flex-wrap:wrap;gap:12px;margin-top:28px}
a,button{display:inline-block;padding:10px 20px;border-radius:999px;font-weight:600;font-size:14px;text-decoration:none;border:1px solid #2a2d35;color:#fff;background:transparent;cursor:pointer;font-family:inherit}
.primary{background:#187CF4;border-color:#187CF4}
</style></head>
<body><main>
<span class="pill">${code} Error · ${esc(e.name)}</span>
<h1>${esc(e.headline)}</h1>
<p>${esc(e.summary)}</p>
<div class="card"><h2>How to fix it</h2><ol>${steps}</ol>
${requestId ? `<div class="id">Request ID: ${esc(requestId)}</div>` : ""}</div>
<div class="row">
<button class="primary" onclick="location.reload()">Try again</button>
<a href="${e.docsHref}" target="_blank" rel="noopener noreferrer">${esc(e.docsLabel)}</a>
<a href="${DISCORD}" target="_blank" rel="noopener noreferrer">Ask on Discord</a>
<a href="/">Back to Home</a>
</div>
<script>setTimeout(function(){location.reload()},30000)</script>
</main></body></html>`;

  return new Response(html, { status: code, headers: { ...headers, "content-type": "text/html; charset=utf-8" } });
}
