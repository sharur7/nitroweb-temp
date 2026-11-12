import { Container, getContainer } from "@cloudflare/containers";

// Runs the image built from ./Dockerfile (Next.js standalone, PORT 8080).
// Container.fetch starts the container and waits for the port before proxying.
export class NitrowebContainer extends Container {
  defaultPort = 8080;
  sleepAfter = "30m";
  enableInternet = true;
}

export default {
  async fetch(request, env) {
    return getContainer(env.NITROWEB).fetch(request);
  },
};
