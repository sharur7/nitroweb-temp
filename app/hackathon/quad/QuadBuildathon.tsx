import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { quadEvent as event } from './event';

const resources = [
  { name: 'NitroStack SDK', description: 'Create the actions your AI can use', href: '/sdk' },
  { name: 'NitroStudio', description: 'Try each action and see what happens', href: '/studio' },
  { name: 'NitroCloud', description: 'Put your project online', href: '/cloud' },
  { name: 'NitroChat', description: 'Let people try it through a chat', href: '/nitrochat' },
];

const days = [
  { date: 'Tue, 24 Nov', title: 'Learn & try', description: 'Start with the guidebook. Try one small MCP example, then choose a product you know.' },
  { date: 'Wed, 25 Nov', title: 'Build one thing', description: 'Make one useful action work. Test it in NitroStudio, then add the next step if you’re ready.' },
  { date: 'Thu, 26 Nov', title: 'Share your project', description: 'Put it online, record a short demo, and submit. Use the day to finish and explain what you built.' },
];

const requirements = [
  ['Project details', 'Name your project, identify the original product, and explain the workflow you improved.'],
  ['Code & live project', 'A GitHub link with your code, a short README explaining how it works, and your working MCP project online.'],
  ['Demo video', 'Show your project in action in under 3 minutes.'],
];

const buildAreas = [
  ['Finance & payments', 'Reimagine a familiar budgeting, banking, or payment workflow.'],
  ['Work & productivity', 'Turn meeting notes into tasks or organize a busy calendar.'],
  ['Developer tools', 'Help someone understand a code change or prepare release notes.'],
  ['Education & research', 'Turn class notes into a revision plan or a practice quiz.'],
  ['Everyday experiences', 'Plan a trip, organize a shopping list, or find time for a study session.'],
  ['Your own idea', 'Choose another recognized product and a workflow worth improving.'],
];

export default function QuadBuildathon() {
  return (
    <div className="quad-site">
      <a href="#quad-main" className="quad-skip">Skip to content</a>
      <header className="quad-header">
        <div className="quad-container quad-nav">
          <div className="quad-brands">
            <Link href="/" aria-label="NitroStack home" className="quad-nitro-brand">
              <Image src="/logo.png" width={26} height={26} alt="" />
              <span>NitroStack</span>
            </Link>
            <span className="quad-brand-cross">×</span>
            <a href="https://www.quadcse.com/" target="_blank" rel="noopener noreferrer" aria-label="Quad AI School website">
              <Image src="/hackathon/quad/quad-ai-white.svg" width={112} height={30} alt="Quad AI" className="quad-partner-logo" />
            </a>
          </div>
          <nav className="quad-header-links" aria-label="Event navigation">
            <a href="#challenge" className="quad-link">Challenge</a>
            <a href="#tracks" className="quad-link">Build areas</a>
            <a href={event.guideUrl} target="_blank" rel="noopener noreferrer" className="quad-link">Guidebook <ArrowUpRight size={15} /></a>
            <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="quad-link quad-nav-register">Registration <ArrowUpRight size={15} /></a>
          </nav>
        </div>
      </header>

      <main id="quad-main" className="quad-container">
        <section className="quad-hero" aria-labelledby="quad-title">
          <div className="quad-hero-copy">
            <p className="quad-eyebrow">QUAD × NITROSTACK / MCP BUILDATHON</p>
            <h1 id="quad-title">NitroStack × Quad AI:<br /><span>Build your next MCP.</span></h1>
            <p className="quad-intro">Start with an app you already use. Imagine a new way it could help you, then bring one small idea to life with AI. New to AI? You can learn as you build.</p>
            <div id="join" className="quad-hero-actions">
              <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="quad-button">
                <span>{event.registrationLabel}</span> <ArrowUpRight size={17} />
              </a>
              <a href={event.discordUrl} target="_blank" rel="noopener noreferrer" className="quad-link">Join Discord <ArrowUpRight size={14} /></a>
            </div>
            <p className="quad-launch-note">24–26 November · Solo participation · Venue and prizes to be announced</p>
          </div>
          <dl className="quad-event-facts">
            <div><dt>When</dt><dd>24–26 November 2026<span>Tuesday to Thursday</span></dd></div>
            <div><dt>Format</dt><dd>Solo buildathon</dd></div>
            <div><dt>Theme</dt><dd>Open innovation</dd></div>
          </dl>
        </section>

        <section id="challenge" className="quad-section" aria-labelledby="challenge-title">
          <h2 id="challenge-title">The challenge</h2>
          <div className="quad-section-content">
            <p>Choose a product you know. Think of one thing you wish it could do, or one task that takes too many steps. Build a small version of that new experience using NitroStack.</p>
            <p className="quad-example">For example: reimagine Google Calendar as a study companion that plans a revision session and adds it to your calendar.</p>
            <details className="quad-rules">
              <summary>What is MCP? <ChevronDown size={15} /></summary>
              <p className="quad-note">MCP stands for Model Context Protocol. It gives an AI a way to connect to apps and use their tools. For your project, that could mean letting AI read a calendar or create a task, instead of only describing what to do.</p>
            </details>
            <details className="quad-rules">
              <summary>Participation rules <ChevronDown size={15} /></summary>
              <ul>
                <li>Build and submit individually. This is a solo buildathon.</li>
                <li>Reimagine one workflow in a recognized product; don’t clone the entire product.</li>
                <li>Use NitroStack and make MCP central to the experience. Mock data is allowed where needed.</li>
                <li>Deploy a working project, submit your repository and demo, and share all three required social posts.</li>
              </ul>
            </details>
            <div id="tracks" className="quad-build-areas">
              <h3>What can you build?</h3>
              <p>Open innovation: there are no fixed competition tracks. These are starting points; choose any recognized product.</p>
              <div className="quad-area-grid">{buildAreas.map(([title, description]) => <article key={title}><h4>{title}</h4><p>{description}</p></article>)}</div>
            </div>
            <div id="schedule" className="quad-schedule">
              <h3>A suggested plan, one step at a time</h3>
              <div className="quad-days">
                {days.map(day => (
                  <article key={day.date}>
                    <span className="quad-day-date">{day.date}</span>
                    <h4>{day.title}</h4>
                    <p>{day.description}</p>
                  </article>
                ))}
              </div>
              <p className="quad-note">Session times and the submission deadline will be shared on Discord.</p>
            </div>
          </div>
        </section>

        <section id="toolkit" className="quad-section" aria-labelledby="toolkit-title">
          <h2 id="toolkit-title">Start here</h2>
          <div className="quad-section-content">
            <p className="quad-learning-intro">Begin with the guidebook, then try one small example before starting your own project. You don’t need to understand everything at once.</p>
            <div className="quad-learning-links">
              <a href={event.guideUrl} target="_blank" rel="noopener noreferrer" className="quad-link">Read the guidebook <ArrowUpRight size={14} /></a>
              {event.learningMapUrl && <a href={event.learningMapUrl} target="_blank" rel="noopener noreferrer" className="quad-link">Follow the learning map <ArrowUpRight size={14} /></a>}
            </div>
            <div className="quad-resources">
              {resources.map(resource => (
                <Link key={resource.name} href={resource.href}>
                  <span><strong>{resource.name}</strong><span>{resource.description}</span></span>
                  <ArrowUpRight size={16} />
                </Link>
              ))}
            </div>
            <p className="quad-note quad-setup-note">Before the event, read the guidebook and <a href="https://cloud.nitrostack.ai" target="_blank" rel="noopener noreferrer">create your NitroCloud account</a>. Follow the setup steps in order, and ask on Discord if you get stuck.</p>
            <a href={event.docsUrl} target="_blank" rel="noopener noreferrer" className="quad-link quad-docs-link">Read the NitroStack docs <ArrowUpRight size={14} /></a>
          </div>
        </section>

        <section id="submission" className="quad-section" aria-labelledby="submission-title">
          <h2 id="submission-title">What to submit</h2>
          <div className="quad-section-content">
            <ul className="quad-requirements">
              {requirements.map(([title, description]) => <li key={title}><strong>{title}</strong><span>{description}</span></li>)}
              <li>
                <strong>Social posts</strong>
                <span>Post on <a href="https://www.youtube.com/@nitrostack" target="_blank" rel="noopener noreferrer">YouTube</a>, <a href="https://x.com/nitrostackai" target="_blank" rel="noopener noreferrer">X</a>, and <a href="https://www.linkedin.com/company/nitrostack-ai/" target="_blank" rel="noopener noreferrer">LinkedIn</a>, tag NitroStack, and include all three links.</span>
              </li>
            </ul>
            <p className="quad-note quad-portal-note">Submit all details through the official portal. Access will be shared during the buildathon.</p>
            <div id="faq" className="quad-faqs">
              <details>
                <summary>Do I need MCP experience? <ChevronDown size={15} /></summary>
                <p>No AI or MCP experience is needed. Basic TypeScript and command-line familiarity are enough to start. Begin with the guidebook, try a small example, and ask questions on Discord as you go.</p>
              </details>
              <details>
                <summary>What if I run out of NitroChat credits? <ChevronDown size={15} /></summary>
                <p>Demonstrate your MCP server through your existing ChatGPT or Claude setup. Try that connection before your demo.</p>
              </details>
              <details>
                <summary>Where can I get help? <ChevronDown size={15} /></summary>
                <p>Ask questions in Discord. Use support tickets for blocking setup, deployment, account, or submission issues. The <a href={event.guideUrl} target="_blank" rel="noopener noreferrer">guidebook</a> has the full rules and support details.</p>
              </details>
              <details>
                <summary>How will projects be judged? <ChevronDown size={15} /></summary>
                <p>The official judging rubric will be announced. Prepare a working deployment and a clear demo showing the workflow you improved and why MCP matters.</p>
              </details>
            </div>
          </div>
        </section>

        <section id="register" className="quad-section quad-registration-section" aria-labelledby="registration-title">
          <div><h2 id="registration-title">Registration</h2><p className="quad-registration-caption">24–26 November 2026<br />One participant per registration.</p></div>
          <div className="quad-section-content">
            <a href={event.registrationUrl} target="_blank" rel="noopener noreferrer" className="quad-button"><span>{event.registrationLabel}</span> <ArrowUpRight size={16} /></a>
            <div className="quad-next-steps"><h3>Get started</h3><ol><li>Open Moonpack and follow the sign-up steps.</li><li><a href={event.discordUrl} target="_blank" rel="noopener noreferrer">Join Discord</a> for announcements, questions, and submission portal access.</li><li>Read the guidebook, try your first example, and choose a product you know.</li></ol></div>
          </div>
        </section>
      </main>

      <footer className="quad-container quad-footer">
        <span>© 2026 NitroStack × Quad</span>
        <nav aria-label="Footer navigation"><Link href="/events">More events</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link></nav>
      </footer>
    </div>
  );
}
