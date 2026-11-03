import { SIGNUP_CTA_URL } from "@/lib/signup-cta";
import { competitors, segments } from "./competitors";
import { Footer, Header } from "./shell";

export default function ComparePage() {
  return (
    <>
      <Header />
      <main>
        <section className="mx-auto max-w-6xl px-5 py-16 lg:px-8 lg:py-20">
          <p className="cm-kicker">NitroStack · Compare</p>
          <h1 className="mt-4 max-w-3xl">How NitroStack compares.</h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-[var(--cm-muted)]">
            One page for each product teams look at before they build and host
            an MCP server. Each page says where NitroStack fits, and where the
            other product is the better choice.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={SIGNUP_CTA_URL} className="cm-btn">
              Sign up for NitroStack
            </a>
            <a href="/free-pocs" className="cm-btn-line">
              Request a free POC
            </a>
          </div>
        </section>

        <div className="mx-auto max-w-6xl space-y-14 px-5 pb-16 lg:px-8">
          {segments.map((segment) => (
            <section key={segment}>
              <h2>{segment}</h2>
              <ul className="cm-directory">
                {competitors
                  .filter((item) => item.segment === segment)
                  .map((item) => (
                    <li key={item.slug}>
                      <a href={`/compare/${item.slug}`}>{item.name}</a>
                      <p>{item.summary}</p>
                    </li>
                  ))}
              </ul>
            </section>
          ))}

          <section className="border-t border-[var(--cm-line)] pt-14">
            <h2>Related, and not a switch.</h2>
            <div className="cm-prose mt-5 max-w-2xl">
              <p>
                <strong>Anthropic</strong> published code execution with MCP.
                That is the pattern Code Mode follows. It is not a server you
                migrate off. The walkthrough of NitroStack’s version is on the{" "}
                <a href="/code-mode">Code Mode page</a>.
              </p>
              <p>
                <strong>Docker MCP Toolkit</strong> runs other people’s servers
                on a laptop, in a container. That is a local catalog, not a
                host for the server you are building.
              </p>
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
