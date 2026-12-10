import Image from "next/image";
import type { ReactNode } from "react";
import { Github } from "lucide-react";
import { links, siteConfig } from "@/app/free-mcp-poc/site";
import { SIGNUP_CTA_URL } from "@/lib/signup-cta";

const chapters = [
  { href: "#what-nitrostack-is", label: "What NitroStack is" },
  { href: "#what-code-mode-changes", label: "What Code Mode changes" },
  { href: "#why-the-catalog-breaks", label: "Why the catalog breaks" },
  { href: "#what-the-model-sees", label: "What the model sees" },
  { href: "#turn-it-on", label: "Turn it on" },
  { href: "#a-script", label: "A script the model can run" },
  { href: "#how-it-compares", label: "How it compares" },
  { href: "#when-not-to-use-it", label: "When not to use it" },
  { href: "#questions", label: "Questions" },
];

const faqs = [
  {
    q: "What is Code Mode?",
    a: "A way to use MCP where the model does not receive every tool. It gets a few meta-tools, writes a short script, and that script calls your real tools on the server. The model sees the script's return value, not every intermediate payload.",
  },
  {
    q: "Do I have to rewrite my tools?",
    a: "No. Code Mode is an opt-in transform in front of the tools you already wrote. Your @Tool controllers stay as they are. If you do not add transforms, the server keeps answering tools/list with the full catalog.",
  },
  {
    q: "What does the model actually see?",
    a: "Three synthetic tools: search, get_schema, and execute. search finds tools by keyword or regular expression. get_schema returns the parameter schema for the tools you name. execute runs a JavaScript string in the sandbox.",
  },
  {
    q: "Where does the script run?",
    a: "In QuickJS compiled to WebAssembly, inside a Node worker. It is not a Cloudflare Worker and not a container. The default pool is 4 workers. The documented caps are a 128 MB heap, a 15 second timeout, and 50 tool calls per script.",
  },
  {
    q: "What stops a bad script?",
    a: "The timeout kills a script that runs too long. The memory cap bounds the heap. maxToolCalls stops a script from calling tools without limit. Destructive tools stay blocked unless you set allowDestructive to true. Those are the controls NitroStack documents. They are not a general security review of your tools.",
  },
  {
    q: "How is this different from Cloudflare and Anthropic?",
    a: "Same pattern, different box. Cloudflare named Code Mode and runs it in a V8 isolate, often with search and execute against a generated SDK. Anthropic published code execution with MCP: tools as files, and the agent writes code that imports them. NitroStack runs JavaScript plus callTool(name, args) inside your MCP server.",
  },
  {
    q: "Should I use Code Mode or BM25 search?",
    a: "Use BM25SearchTransform when you only need a smaller catalog: search_tools and call_tool, with no script and no sandbox. Use Code Mode when the model should filter, loop, or combine tools before anything returns to the chat. A server with a handful of tools usually does not need either.",
  },
  {
    q: "How do I try Code Mode?",
    a: "Watch the walkthrough on this page, sign up for NitroStack Cloud to deploy a server, or star the repo on GitHub. The template is at docs.nitrostack.ai/templates/code-mode.",
  },
];

const enableSnippet = `import { McpApp, Module, CodeModeTransform } from '@nitrostack/core';

@McpApp({
  module: AppModule,
  server: { name: 'your-service', version: '1.1.0' },
  transforms: [
    new CodeModeTransform({
      workerPoolSize: 4,
      memoryLimitMb: 128,
      timeoutMs: 15000,
      maxToolCalls: 50,
      allowDestructive: false,
    }),
  ],
})
@Module({
  name: 'app',
  controllers: [], // your existing controllers
})
export class AppModule {}`;

const scriptSnippet = `const users = await callTool('get_customers', { limit: 1000 });
const active = users.filter((user) => user.status === 'active');
const analytics = await callTool('calculate_churn', {
  userIds: active.map((user) => user.id),
});

return {
  totalAnalyzed: active.length,
  highRiskCount: analytics.highRisk.length,
};`;

export default function CodeModePage() {
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <>
      <Header />
      <main>
        <Hero />
        <div className="mx-auto grid min-w-0 max-w-6xl grid-cols-1 gap-12 px-5 pb-24 lg:grid-cols-[13rem_minmax(0,1fr)] lg:px-8">
          <Contents />
          <article>
            <Chapter
              id="what-nitrostack-is"
              index="01"
              title="What NitroStack is"
            >
              <p>
                NitroStack is a TypeScript framework for{" "}
                <strong>Model Context Protocol (MCP)</strong> servers. MCP is
                the protocol agents use to call tools. You describe those tools
                in code. The server speaks MCP. The model calls the tools.
              </p>
              <p>
                The path the docs describe is short. Create a server with the
                SDK, test tool calls in NitroStudio, then deploy to NitroCloud.
                Cloud hosting includes push-to-deploy, scale-to-zero, custom
                domains, and TLS. This page is about one opt-in piece of that
                server: Code Mode, shipped in <code className="cm-inline">@nitrostack/core</code>{" "}
                and <code className="cm-inline">@nitrostack/cli</code> 1.1.
              </p>
              <p>
                Read this if you are building or already running an MCP server
                and the tool list is large enough to crowd the prompt. After
                this page you should know when to turn Code Mode on, the three
                tools the model sees, and what the sandbox will not do.
              </p>
            </Chapter>

            <Chapter
              id="what-code-mode-changes"
              index="02"
              title="What Code Mode changes"
            >
              <p>
                Normal MCP works like this. The server answers{" "}
                <code className="cm-inline">tools/list</code> with every tool.
                The model calls one tool, reads the result in the chat, thinks,
                and calls the next tool.
              </p>
              <p>
                Code Mode uses the same protocol and a different shape. The
                model does not see the full catalog. It gets a small set of
                meta-tools, writes a short script, and that script calls the
                real tools next to the server. Only the final return value
                comes back to the model.
              </p>
              <p>
                NitroStack did not invent this. Cloudflare named it Code Mode.
                Anthropic published the same idea as code execution with MCP.
                NitroStack puts it on your server, as a transform, so a normal{" "}
                <code className="cm-inline">@Tool</code> controller stays as it
                is.
              </p>
            </Chapter>

            <Chapter
              id="why-the-catalog-breaks"
              index="03"
              title="Why a full catalog breaks"
            >
              <p>
                Three things get worse once a server exposes dozens of tools.
              </p>
              <ol>
                <li>
                  <strong>The prompt fills up before the user types.</strong>{" "}
                  Every schema sits in context. Cloudflare has published that
                  their full API, exposed as native tools, is about 1.17 million
                  tokens. Anthropic&apos;s engineering post describes a drop
                  from about 150,000 tokens to about 2,000 when they stopped
                  putting the whole catalog in context. Those are their
                  measurements, not a NitroStack benchmark of your server.
                </li>
                <li>
                  <strong>Each step is another model turn.</strong> Fetch rows,
                  filter them, then aggregate. The intermediate data comes back
                  into the chat every time.
                </li>
                <li>
                  <strong>Models have read more real code than tool-call JSON.</strong>{" "}
                  Cloudflare&apos;s line is that LLMs are better at writing code
                  to call MCP than at calling MCP directly. A large flat catalog
                  makes the wrong tool more likely.
                </li>
              </ol>
              <p>
                Splitting one product into many small servers, or adding
                search-then-call, helps the model find a tool. It does not
                remove the hop for every step. Code Mode is the version that
                runs those steps in one script.
              </p>
            </Chapter>

            <Chapter
              id="what-the-model-sees"
              index="04"
              title="What the model sees"
            >
              <div className="cm-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th>Tool</th>
                      <th>Job</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td><code className="cm-inline">search</code></td>
                      <td>Find tools by keyword or regular expression.</td>
                    </tr>
                    <tr>
                      <td><code className="cm-inline">get_schema</code></td>
                      <td>Return the parameter schema for the tools you name.</td>
                    </tr>
                    <tr>
                      <td><code className="cm-inline">execute</code></td>
                      <td>Run a JavaScript string in the sandbox.</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Inside <code className="cm-inline">execute</code>, the script
                calls a real tool with{" "}
                <code className="cm-inline">await callTool(name, args)</code>.
                That call hits your controller in the same process. NitroStack
                marks the async context so the internal call skips the transform
                pipeline and does not call itself again.
              </p>
              <p>The loop is the whole trick.</p>
              <ol className="cm-steps">
                <li>
                  <span className="cm-step-n">1</span>
                  <span>The model receives the three meta-tools, not the full catalog.</span>
                </li>
                <li>
                  <span className="cm-step-n">2</span>
                  <span>
                    <code className="cm-inline">search</code> answers “what exists for invoices?”
                  </span>
                </li>
                <li>
                  <span className="cm-step-n">3</span>
                  <span>
                    <code className="cm-inline">get_schema</code> returns how to call the tools it found.
                  </span>
                </li>
                <li>
                  <span className="cm-step-n">4</span>
                  <span>
                    <code className="cm-inline">execute</code> runs the script in QuickJS.
                  </span>
                </li>
                <li>
                  <span className="cm-step-n">5</span>
                  <span>The script calls your tools locally. Intermediate data stays in the worker.</span>
                </li>
                <li>
                  <span className="cm-step-n">6</span>
                  <span>The model receives only the return value.</span>
                </li>
              </ol>
              <p>
                The documented runtime is JavaScript (ES2020) on QuickJS
                compiled to WebAssembly, in a pre-warmed Node worker pool. The
                default pool size is 4. The caps we document with the transform
                are a 128 MB heap, a 15 second timeout, and 50 tool calls per
                script. Destructive tools stay blocked unless you set{" "}
                <code className="cm-inline">allowDestructive: true</code>. You
                can change those numbers when you construct the transform. They
                are configuration, not a measured throughput claim.
              </p>
            </Chapter>

            <Chapter id="turn-it-on" index="05" title="Turn it on">
              <p>
                You need <code className="cm-inline">@nitrostack/core</code> and{" "}
                <code className="cm-inline">@nitrostack/cli</code> at 1.1.0 or
                later. Code Mode stays off until you pass it in{" "}
                <code className="cm-inline">transforms</code>.{" "}
                <code className="cm-inline">AppModule</code> below is your
                existing module. This snippet shows the transform, not a new
                controller.
              </p>
              <CodeBlock label="server.ts" code={enableSnippet} />
              <p>Or start from the CLI preset:</p>
              <CodeBlock
                label="terminal"
                code={"npx @nitrostack/cli@1.1.0 init my-code-server --preset code-mode"}
              />
              <p>
                The template docs are at{" "}
                <a href="https://docs.nitrostack.ai/templates/code-mode">
                  docs.nitrostack.ai/templates/code-mode
                </a>
                . The 1.1 write-up is{" "}
                <a href="https://nitrostack.ai/blog/introducing-code-mode-and-mcp-tool-transforms-in-nitrostack">
                  Introducing Code Mode and MCP Tool Transforms
                </a>
                . If you leave <code className="cm-inline">transforms</code>{" "}
                unset, a server on stdio, SSE, or stateless HTTP keeps the
                previous behavior.
              </p>
            </Chapter>

            <Chapter
              id="a-script"
              index="06"
              title="A script the model can run"
            >
              <p>
                This is the shape of a script inside{" "}
                <code className="cm-inline">execute</code>. It assumes two tools
                that your server may not have. It is an example of the call
                pattern, not a tool NitroStack ships.
              </p>
              <CodeBlock label="execute.js" code={scriptSnippet} />
              <p>
                The filter runs in the worker. The model does not receive the
                thousand customer rows. It receives the object the script
                returns. If those tools return a different shape, the script has
                to match that shape. The transform does not invent fields for
                you.
              </p>
            </Chapter>

            <Chapter id="how-it-compares" index="07" title="How it compares">
              <div className="cm-table-wrap">
                <table>
                  <thead>
                    <tr>
                      <th></th>
                      <th>Cloudflare</th>
                      <th>Anthropic</th>
                      <th>NitroStack</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <th>Sandbox</th>
                      <td>V8 isolate / Dynamic Worker</td>
                      <td>Sandbox runtime, tools as files</td>
                      <td>QuickJS WASM in a Node worker</td>
                    </tr>
                    <tr>
                      <th>What the model writes</th>
                      <td>TypeScript or JS against a generated SDK</td>
                      <td>Code that imports tools from a virtual filesystem</td>
                      <td>
                        JS that calls <code className="cm-inline">callTool(name, args)</code>
                      </td>
                    </tr>
                    <tr>
                      <th>Meta-tools</th>
                      <td>Often search and execute</td>
                      <td>Code execution over the files</td>
                      <td>search, get_schema, execute</td>
                    </tr>
                    <tr>
                      <th>Where it sits</th>
                      <td>Their Agents SDK, or their API MCP server</td>
                      <td>Their code-execution pattern</td>
                      <td>Your MCP server, as a transform</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p>
                Primary posts:{" "}
                <a href="https://blog.cloudflare.com/code-mode/">
                  Cloudflare, September 2025
                </a>
                ,{" "}
                <a href="https://www.anthropic.com/engineering/code-execution-with-mcp">
                  Anthropic, November 2025
                </a>
                , and{" "}
                <a href="https://blog.cloudflare.com/code-mode-mcp/">
                  Cloudflare&apos;s server-side follow-up
                </a>
                .
              </p>
            </Chapter>

            <Chapter
              id="when-not-to-use-it"
              index="08"
              title="When not to use it"
            >
              <p>
                Use <code className="cm-inline">BM25SearchTransform</code> when
                you only need a smaller catalog. That transform exposes{" "}
                <code className="cm-inline">search_tools</code> and{" "}
                <code className="cm-inline">call_tool</code>. There is no
                sandbox and no script. The 1.1 post illustrates a 60-tool
                catalog at about 14,200 tokens against about 1,650 tokens for
                that search-and-call surface. Treat that as the illustration in
                the post. It is not a measurement of your catalog.
              </p>
              <p>
                The same post says you can mark a tool{" "}
                <code className="cm-inline">alwaysVisible: true</code> when the
                model should call it directly, with no search step. Use that for
                a tool the agent hits on almost every turn.
              </p>
              <p>
                Code Mode is a poor default for a server with a few tools. The
                extra search and script steps cost a turn you did not need. If
                the catalog is small, leave the transform off.
              </p>
            </Chapter>

            <Chapter id="questions" index="09" title="Questions">
              <div className="cm-faq">
                {faqs.map((item) => (
                  <details key={item.q}>
                    <summary>{item.q}</summary>
                    <p>{item.a}</p>
                  </details>
                ))}
              </div>
            </Chapter>

            <section className="border-t border-[var(--cm-line)] py-14">
              <h2>If the catalog is the problem, start here.</h2>
              <p className="cm-muted mt-4 max-w-xl">
                Watch the walkthrough, sign up for NitroStack Cloud to deploy,
                or star the repo.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href="/code-mode/presentation" className="cm-btn">
                  Watch the walkthrough
                </a>
                <a href={SIGNUP_CTA_URL} className="cm-btn-line">
                  Sign up for NitroStack
                </a>
                <a href={links.github} className="cm-btn-line gap-2">
                  <Github size={18} aria-hidden="true" />
                  Star our GitHub repo
                </a>
              </div>
            </section>

            <section className="border-t border-[var(--cm-line)] py-14">
              <h2>Ask the team for a free POC.</h2>
              <p className="cm-muted mt-4 max-w-xl">
                Submit a request for a free POC with our team. Send it whether
                you need one or not. We will tell you if it fits.
              </p>
              <a href="/free-pocs" className="cm-btn mt-6">
                Request a free POC
              </a>
            </section>
          </article>
        </div>
      </main>
      <Footer />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
    </>
  );
}

function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--cm-line)] bg-[color-mix(in_srgb,var(--cm-bg)_88%,transparent)] backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 lg:px-8">
        <a href={links.nitrostack} className="flex items-center gap-2.5 font-semibold text-[var(--cm-ink)] no-underline">
          <Image src="/logo.png" alt="NitroStack" width={28} height={28} />
          NitroStack
        </a>
        <nav className="flex items-center gap-5 text-sm">
          <a href="/code-mode/presentation" className="hidden text-[var(--cm-muted)] no-underline sm:inline">
            Walkthrough
          </a>
          <a href="https://nitrostack.ai/blog/introducing-code-mode-and-mcp-tool-transforms-in-nitrostack" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            Blog
          </a>
          <a href="https://docs.nitrostack.ai/templates/code-mode" className="hidden text-[var(--cm-muted)] no-underline md:inline">
            Docs
          </a>
          <a href={SIGNUP_CTA_URL} className="cm-btn !py-2 !px-3.5 text-sm">
            Sign up
          </a>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="mx-auto grid max-w-6xl grid-cols-1 items-start gap-12 px-5 py-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(20rem,0.85fr)] lg:px-8 lg:py-20">
      <div>
        <p className="cm-kicker">NitroStack 1.1 · Code Mode</p>
        <h1 className="mt-4">
          Keep the tool catalog out of the prompt.
        </h1>
        <p className="mt-6 max-w-xl text-lg leading-relaxed text-[var(--cm-muted)]">
          The model writes a short script. The script calls your MCP tools on
          the server. Only the final result comes back into the chat.
        </p>
        <a
          href="https://www.producthunt.com/products/nitrostack?embed=true&utm_source=badge-top-post-badge&utm_medium=badge&utm_campaign=badge-nitrostack"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://api.producthunt.com/widgets/embed-image/v1/top-post-badge.svg?post_id=1273961&theme=light&period=daily&t=1792402065804"
            alt="NitroStack — Product Hunt top post of the day"
            width={250}
            height={54}
          />
        </a>
      </div>
      <div className="cm-actions lg:mt-14">
        <a href="/code-mode/presentation" className="cm-btn">
          Watch the walkthrough
        </a>
        <a href={SIGNUP_CTA_URL} className="cm-btn-line">
          Sign up for NitroStack
        </a>
        <a href={links.github} className="cm-btn-line gap-2">
          <Github size={18} aria-hidden="true" />
          Star our GitHub repo
        </a>
      </div>
    </section>
  );
}

function Contents() {
  return (
    <nav className="cm-toc min-w-0 max-w-full lg:sticky lg:top-24 lg:self-start" aria-label="On this page">
      <p className="cm-kicker">On this page</p>
      <ul className="mt-3 flex gap-4 overflow-x-auto pb-1 text-sm lg:block lg:space-y-2 lg:overflow-visible">
        {chapters.map((chapter) => (
          <li key={chapter.href} className="shrink-0">
            <a href={chapter.href}>{chapter.label}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
}

function Chapter({
  id,
  index,
  title,
  children,
}: {
  id: string;
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-[var(--cm-line)] py-14">
      <p className="cm-kicker">{index}</p>
      <h2>{title}</h2>
      <div className="cm-prose mt-5 max-w-2xl">{children}</div>
    </section>
  );
}

function CodeBlock({ label, code }: { label: string; code: string }) {
  return (
    <figure className="cm-code">
      <figcaption>{label}</figcaption>
      <pre>
        <code>{code}</code>
      </pre>
    </figure>
  );
}

function Footer() {
  const social = [
    { label: "Docs", href: "https://docs.nitrostack.ai/templates/code-mode" },
    { label: "Blog", href: "https://nitrostack.ai/blog/introducing-code-mode-and-mcp-tool-transforms-in-nitrostack" },
    { label: "GitHub", href: links.github },
    { label: "Discord", href: links.discord },
  ];

  return (
    <footer className="border-t border-[var(--cm-line)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-8 text-sm text-[var(--cm-muted)] lg:px-8 md:flex-row md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} NitroStack ·{" "}
          <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
        </p>
        <nav className="flex flex-wrap gap-x-5 gap-y-2">
          {social.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
          <a href={links.privacy}>Privacy</a>
          <a href={links.terms}>Terms</a>
        </nav>
      </div>
    </footer>
  );
}
