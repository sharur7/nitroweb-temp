import { Container, getContainer } from "@cloudflare/containers";
import { gatewayErrorResponse } from "./error-pages.mjs";

// Runs the image built from ./Dockerfile (Next.js standalone, PORT 8080).
// Container.fetch starts the container and waits for the port before proxying.
export class NitrowebContainer extends Container {
  defaultPort = 8080;
  sleepAfter = "30m";
  enableInternet = true;
}

const GATEWAY_STATUSES = new Set([502, 503, 504]);

export default {
  async fetch(request, env) {
    const requestId = request.headers.get("cf-ray") || undefined;
    try {
      const res = await getContainer(env.NITROWEB).fetch(request);
      // Replace bare proxy/container gateway errors with a page that explains the fix.
      // Responses the Next.js app rendered itself (HTML) are passed through untouched.
      if (GATEWAY_STATUSES.has(res.status)) {
        const type = res.headers.get("content-type") || "";
        if (!type.includes("text/html")) {
          return gatewayErrorResponse(request, res.status, requestId);
        }
      }
      return res;
    } catch (err) {
      console.error("container fetch failed", err);
      return gatewayErrorResponse(request, 502, requestId);
    }
  },
};
