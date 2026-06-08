'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    CheckCircle,
    Clock,
    Rocket,
    Server,
    Zap,
    Terminal,
    Github,
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CallToAction } from '@/components/ui/cta-3';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { Card, CardContent } from '@/components/ui/card';
import { LinesPatternCard, LinesPatternCardBody } from '@/components/ui/card-with-lines-patter';
import {
    FeaturesSectionWithBentoGrid,
    SkeletonOne,
    SkeletonTwo,
    SkeletonThree,
    SkeletonFour,
    type FeatureBentoItem,
} from '@/components/ui/feature-section-with-bento-grid';
import { Timeline } from '@/components/ui/timeline';
import { FaqsSection } from '@/components/ui/faqs-1';
import { DiscordIcon, XIcon, YoutubeIcon, LinkedinIcon, RedditIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';
import HorizonHeroSection from '@/components/ui/horizon-hero-section';
import type { TimelineEntry } from '@/components/ui/shine-border';

const REGISTER_URL = 'https://cloud.nitrostack.ai/hackathon';
const EARLY_ACCESS_URL = 'https://cloud.nitrostack.ai/early-access';
const DOCS_URL = 'https://docs.nitrostack.ai';
const GITHUB_URL = 'https://github.com/nitrocloudofficial/nitrostack';
const DISCORD_URL = 'https://discord.gg/uVWey6UhuD';
const X_URL = 'https://x.com/nitrostackai';
const YOUTUBE_URL = 'https://www.youtube.com/@nitrostack';
const LINKEDIN_URL = 'https://linkedin.com/company/nitrostack-ai/';
const REDDIT_URL = 'https://reddit.com/r/nitrostack';

const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
        opacity: 1,
        y: 0,
        transition: { delay: i * 0.08, duration: 0.45, ease: 'easeOut' },
    }),
};

// --- Section 2: What Makes This Different (GlowingEffect cards like UseCases) ---
const differentiatorFeatures: FeatureBentoItem[] = [
    {
        title: 'Deployment Required',
        description: 'Every submission must be deployed and running. No local demos and no mockups.',
        skeleton: <SkeletonOne />,
        className: 'col-span-1 md:col-span-4 lg:col-span-4 border-b md:border-r dark:border-neutral-800',
    },
    {
        title: 'Real Integrations Only',
        description: 'Connect to live APIs, data sources, and production systems for real validation.',
        skeleton: <SkeletonTwo />,
        className: 'col-span-1 md:col-span-2 lg:col-span-2 border-b dark:border-neutral-800',
    },
    {
        title: 'Public Repo Submission',
        description: 'Code must be submitted through a public GitHub repository for transparent review.',
        skeleton: <SkeletonThree />,
        className: 'col-span-1 md:col-span-3 lg:col-span-3 border-b md:border-r dark:border-neutral-800',
    },
    {
        title: 'Production-Readiness Judging',
        description: 'Architecture, reliability, and operational quality determine final ranking.',
        skeleton: <SkeletonFour />,
        className: 'col-span-1 md:col-span-3 lg:col-span-3 border-b md:border-none',
    },
];

// --- Section 4: What Others Have Built (Real hackathon projects) ---
const projectExamples = [
    {
        logo: '/assets/Columbus1.png',
        title: 'Columbus',
        description: 'Replace manual market research with an autonomous intelligence layer. 43 executive-grade tools that turn raw competitor data into executable strategy at high velocity.',
    },
    {
        logo: '/assets/hackmython.png',
        title: 'Hack My Thon',
        description: 'The world\'s first self-evolving MCP server. It doesn\'t just report data, it writes its own capabilities at runtime to bridge reporting gaps as they happen.',
    },
    {
        logo: '/assets/Insuremate.png',
        title: 'InsureMate',
        description: 'Forget policy hunting. InsureMate orchestrates the entire insurance lifecycle, from risk scoring to final booking, in a single high-stakes AI conversation.',
    },
    {
        logo: '/assets/Commitguard.png',
        title: 'CommitGuard',
        description: 'Stop supply chain breaches before they happen. Predict risk across 4 critical systems and run \'what-if\' simulations using a single production-ready tool call.',
    },
    {
        logo: '/assets/Finmate.png',
        title: 'FinMate',
        description: 'Total financial control, unified. A context-aware AI engine that merges credit analysis, loan optimization, and investment planning into one seamless, high-speed workflow.',
    },
    {
        logo: '/assets/R&L Co.png',
        title: 'R&L Co.',
        description: 'Cold outbound, fully automated. From lead sourcing to campaign launch, collapse hours of outbound ops into 13 AI tools that ship personalized messages at scale.',
    },
    {
        logo: '/assets/R 360.png',
        title: 'R 360',
        description: 'Workforce intelligence, orchestrated. One staffing request triggers skill matching, availability scoring, and guarded allocation across 9 MongoDB collections, no manual handoffs.',
    },
    {
        logo: '/assets/Vulnera.png',
        title: 'Vulnera',
        description: 'Ship or don\'t ship, decided by policy, not gut. Converts vulnerability scan noise into a binary ship verdict, exact fix commands, and a stakeholder-ready PDF in one flow.',
    },
    {
        logo: '/assets/TWM Finance.png',
        title: 'TWM Finance',
        description: '46 tools covering the full loan lifecycle. From customer onboarding to EMI collections and pre-closure, with 6 business rule gates enforced at every critical step.',
    },
];

// --- Section 3: How It Works (GlowingEffect cards) ---
const howItWorksSteps = [
    {
        icon: <Rocket className="h-4 w-4 text-foreground" />,
        title: 'Register',
        description: 'Complete the registration form and lock your participation in the 48-hour build sprint. Get SDK access and hackathon resources.',
        area: 'md:[grid-area:1/1/2/7]',
    },
    {
        icon: <Server className="h-4 w-4 text-foreground" />,
        title: 'Scaffold / Connect',
        description: 'Create your MCP server with NitroStack SDK and connect real external integrations. Initialize project and connect APIs.',
        area: 'md:[grid-area:1/7/2/13]',
    },
    {
        icon: <Zap className="h-4 w-4 text-foreground" />,
        title: 'Deploy',
        description: 'Deploy to NitroCloud so judges can validate live behavior. Production URL required. Validate end-to-end flow.',
        area: 'md:[grid-area:2/1/3/7]',
    },
    {
        icon: <CheckCircle className="h-4 w-4 text-foreground" />,
        title: 'Submit',
        description: 'Share your public repository and deployed endpoint before the submission deadline. Public GitHub repo and live deployment.',
        area: 'md:[grid-area:2/7/3/13]',
    },
];

// --- Section 5: Timeline (Aceternity Timeline with cards) ---
const timelineData = [
    {
        title: 'Registration Opens',
        content: (
            <div className="space-y-3">
                <p className="text-foreground text-sm md:text-base font-bold font-poppins">Apr 10, 2026</p>
                <Card className="border-border bg-white/[0.02] shadow-sm">
                    <CardContent className="px-5 py-4">
                        <p className="leading-relaxed text-foreground/60 font-poppins text-sm">
                            Sign up and lock your spot. Receive your builder kit with SDK access, docs, and Discord invite.
                        </p>
                    </CardContent>
                </Card>
            </div>
        ),
    },
    {
        title: '48-Hour Sprint Begins',
        content: (
            <div className="space-y-3">
                <p className="text-foreground text-sm md:text-base font-bold font-poppins">Apr 17, 2026</p>
                <Card className="border-border bg-white/[0.02] shadow-sm">
                    <CardContent className="px-5 py-4">
                        <p className="leading-relaxed text-foreground/60 font-poppins text-sm">
                            The clock starts. Scaffold your MCP server, connect integrations, and deploy. Build fast, ship real.
                        </p>
                    </CardContent>
                </Card>
            </div>
        ),
    },
    {
        title: 'Submission Deadline',
        content: (
            <div className="space-y-3">
                <p className="text-foreground text-sm md:text-base font-bold font-poppins">Apr 19, 2026</p>
                <Card className="border-border bg-white/[0.02] shadow-sm">
                    <CardContent className="px-5 py-4">
                        <p className="leading-relaxed text-foreground/60 font-poppins text-sm">
                            Push your code to a public repo and ensure your deployment is live and accessible for validation.
                        </p>
                    </CardContent>
                </Card>
            </div>
        ),
    },
    {
        title: 'Winners Announced',
        content: (
            <div className="space-y-3">
                <p className="text-foreground text-sm md:text-base font-bold font-poppins">Apr 20, 2026</p>
                <Card className="border-border bg-white/[0.02] shadow-sm">
                    <CardContent className="px-5 py-4">
                        <p className="leading-relaxed text-foreground/60 font-poppins text-sm">
                            Results are in. Grand prize, category prizes, and builder recognition announced across all channels.
                        </p>
                    </CardContent>
                </Card>
            </div>
        ),
    },
];


const heroPrizeEvents: TimelineEntry[] = [
    {
        label: 'Grand Prize',
        message: (
            <>
                <span className="font-semibold text-foreground">$5,000</span> cash + NitroCloud Pro + featured case study.
            </>
        ),
        icon: {
            name: 'Shapes',
            textColor: 'text-[#187CF4]',
            borderColor: 'border-[#187CF4]/40',
        },
    },
    {
        label: 'Category Awards',
        message: (
            <>
                <span className="font-semibold text-foreground">$1,000 each</span> for Integration, Architecture, and Creativity.
            </>
        ),
        icon: {
            name: 'Send',
            textColor: 'text-[#05A3FD]',
            borderColor: 'border-[#05A3FD]/40',
        },
    },
    {
        label: 'Builder Recognition',
        message: (
            <>
                <span className="font-semibold text-foreground">Gallery feature</span> + deployment opportunities.
            </>
        ),
        icon: {
            name: 'Check',
            textColor: 'text-foreground',
            borderColor: 'border-white/30',
        },
    },
];

const prizeStats = [
    { value: '$5,000', label: 'Grand Prize' },
    { value: '$3,000', label: 'Category Prizes' },
];

// --- Section 9: FAQ (includes judging criteria) ---
const faqs = [
    {
        q: 'What does "Production Readiness" mean for judging?',
        a: 'Your MCP server must be deployed and live, handling real requests with proper error handling and authentication where appropriate. Judges will test your endpoint directly , local-only projects receive zero points in this category.',
    },
    {
        q: 'Do I need prior MCP experience?',
        a: 'No. The NitroStack SDK abstracts MCP complexity. If you can write TypeScript, you can build an MCP server. Our docs and quickstart will get you deploying in minutes.',
    },
    {
        q: 'Is deployment mandatory?',
        a: 'Yes. Every submission must be deployed and accessible. Local-only projects will not be judged. NitroCloud offers free-tier deployment for hackathon participants.',
    },
    {
        q: 'Can I build solo?',
        a: 'Yes. Solo builders and teams up to 3 are welcome. There is no advantage to team size , quality of the deployed system is all that matters.',
    },
    {
        q: 'What qualifies as production-ready?',
        a: 'A deployed MCP server that handles real requests, has error handling, authentication where appropriate, and passes basic validation. Judges evaluate architecture quality, integration depth, and how well you leverage NitroStack tooling.',
    },
    {
        q: 'How are submissions judged?',
        a: 'Submissions are evaluated on five criteria: Production Readiness (30%) , deployed, running, handling real requests with proper error handling. Architecture Quality (25%) , clean code, modular design, separation of concerns, type safety. Integration Depth (20%) , meaningful use of external APIs, data sources, and services. Validation Success (15%) , passing test suites, health checks, and MCP compliance validation. Use of NitroStack (10%) , effective use of SDK decorators, Cloud deployment, Studio validation, or Chat.',
    },
    {
        q: 'What happens after the hackathon?',
        a: 'Winning projects get amplified across NitroStack channels. Top builders may receive NitroCloud credits, featured placement in our templates gallery, and direct access to the NitroStack team.',
    },
];

const faqQuestions = faqs.map((item, idx) => ({
    id: `item-${idx + 1}`,
    title: item.q,
    content: item.a,
}));

// --- GlowingEffect grid item (same pattern as UseCases / Studio) ---
interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: string;
}

function ProjectCard({ area, icon, title, description }: GridItemProps) {
    return (
        <li className={cn('min-h-[12rem] list-none', area)}>
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                    spread={40}
                    glow
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                    variant="blue"
                />
                <div className="relative flex h-full flex-col justify-between gap-4 overflow-hidden rounded-xl border-[0.75px] border-border/50 bg-card p-6 shadow-sm md:p-8">
                    <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-3">
                            <div className="w-fit shrink-0 rounded-lg border-[0.75px] border-border bg-muted/70 p-2">
                                {icon}
                            </div>
                            <h3 className="text-xl font-bold tracking-tight text-foreground font-poppins">{title}</h3>
                        </div>
                    </div>
                    <p className="text-sm leading-relaxed text-foreground/50 font-poppins">{description}</p>
                </div>
            </div>
        </li>
    );
}

// --- Project showcase card with image logo ---
interface ProjectShowcaseProps {
    logo: string;
    title: string;
    description: string;
    featured?: boolean;
}

function ProjectShowcaseCard({ logo, title, description, featured }: ProjectShowcaseProps) {
    const isNarrowLogo = title === 'Hack My Thon' || title === 'R 360' || title === 'Vulnera';
    return (
        <div className={cn(
            'flex flex-col relative overflow-hidden rounded-xl border border-border p-6 h-full',
            featured ? 'bg-[#187CF4]/10' : 'bg-white/[0.02]'
        )}>
            {featured && (
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#4f4f4f12_1px,transparent_1px),linear-gradient(to_bottom,#4f4f4f12_1px,transparent_1px)] bg-[size:50px_56px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />
            )}
            <article className="relative flex flex-col items-center text-center gap-4">
                {/* Line 1: Logo , fits container width, bigger than name */}
                <div className={cn(
                    'w-full flex items-center justify-center mx-auto',
                    isNarrowLogo ? 'max-w-[150px]' : 'max-w-[220px]'
                )}>
                    <img
                        src={logo}
                        alt={`${title} logo`}
                        className="w-full h-auto object-contain"
                    />
                </div>

                {/* Line 2: Subtext */}
                <p className="text-sm text-foreground/60 leading-relaxed font-poppins">{description}</p>
            </article>
        </div>
    );
}

export default function HackathonPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
            <Navbar onContactClick={() => setIsContactOpen(true)} />

            <main>
                {/* SECTION 1 , HERO */}
                <HorizonHeroSection
                    registerUrl={REGISTER_URL}
                    docsUrl={EARLY_ACCESS_URL}
                    prizeEvents={heroPrizeEvents}
                    prizeStats={prizeStats}
                />

                {/* SECTION 2 , WHAT MAKES THIS DIFFERENT */}
                <section className="w-full pt-12 pb-10 lg:pt-16 lg:pb-12 bg-background" id="different">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={fadeUp}
                            custom={0}
                            className="flex flex-col items-center text-center gap-4 mb-10"
                        >
                            <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                Not Your Typical Hackathon
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                                What Makes This Different
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-muted-foreground font-poppins">
                                This hackathon filters for builders who ship working systems, not slide decks.
                            </p>
                        </motion.div>
                        <FeaturesSectionWithBentoGrid
                            features={differentiatorFeatures}
                        />
                    </div>
                </section>

                {/* SECTION 3 , HOW IT WORKS (GlowingEffect cards) */}
                <section className="w-full py-10 lg:py-12 bg-background" id="how-it-works">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={fadeUp}
                            custom={0}
                            className="flex flex-col items-center text-center gap-4 mb-10"
                        >
                            <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                4 Steps
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                                How It Works
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-muted-foreground font-poppins">
                                Four steps from registration to submission. Clarity over decoration.
                            </p>
                        </motion.div>

                        <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-2 max-w-7xl mx-auto">
                            {howItWorksSteps.map((item, index) => (
                                <ProjectCard
                                    key={index}
                                    area={item.area}
                                    icon={item.icon}
                                    title={item.title}
                                    description={item.description}
                                />
                            ))}
                        </ul>
                    </div>
                </section>

                {/* SECTION 4 , WHAT OTHERS HAVE BUILT (Testimonial-style project showcase) */}
                <section className="w-full py-10 lg:py-12 bg-background" id="projects">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={fadeUp}
                            custom={0}
                            className="flex flex-col items-center text-center gap-4 mb-10"
                        >
                            <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                Project Examples
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                                What Others Have Built
                            </h2>
                            <p className="mt-2 max-w-xl text-sm text-muted-foreground font-poppins">
                                Real projects from our internal hackathon. Each one deployed, validated, and running in production.
                            </p>
                        </motion.div>

                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
                            {projectExamples.map((item, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
                                    whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                                    transition={{ delay: i * 0.12, duration: 0.5 }}
                                    viewport={{ once: true }}
                                >
                                    <ProjectShowcaseCard
                                        logo={item.logo}
                                        title={item.title}
                                        description={item.description}
                                        featured={false}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* SECTION 5 , TIMELINE (Aceternity scroll-animated) */}
                <section className="w-full py-10 lg:py-12 bg-background" id="timeline">
                    <div className="container mx-auto px-4 max-w-7xl">
                        <motion.div
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true, margin: '-50px' }}
                            variants={fadeUp}
                            custom={0}
                            className="flex flex-col items-center text-center gap-4 mb-10"
                        >
                            <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                                Schedule
                            </Badge>
                            <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                                Timeline
                            </h2>
                        </motion.div>
                        <Timeline data={timelineData} />
                    </div>
                </section>

                {/* SECTION 8 , ACTIVATION BRIDGE (LinesPatternCard like Community) */}
                <section className="w-full py-10 lg:py-12 bg-background" id="get-started">
                    <div className="mx-auto px-4 w-full max-w-[1400px]">
                        <LinesPatternCard className="rounded-[2.5rem] border-border bg-card dark:bg-[#0E0F14]">
                            <LinesPatternCardBody className="py-12 md:py-16">
                                <div className="relative flex flex-col items-center text-center space-y-10">
                                    <h2 className="text-balance text-3xl font-bold leading-tight sm:text-4xl font-poppins text-foreground">
                                        Connect and validate in minutes
                                    </h2>
                                    <p className="max-w-xl text-sm text-muted-foreground font-poppins">
                                        NitroStack gets you from zero to a deployed MCP server faster than any other stack.
                                        Scaffold with the SDK, test in Studio, deploy to Cloud. Your first deploy can happen before lunch.
                                    </p>

                                    <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
                                        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <Github className="size-4 mr-2" />
                                                GitHub
                                            </Button>
                                        </a>
                                        <a href={DISCORD_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <DiscordIcon className="size-4 mr-2" />
                                                Discord
                                            </Button>
                                        </a>
                                        <a href={X_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <XIcon className="size-4 mr-2" />
                                                X
                                            </Button>
                                        </a>
                                        <a href={YOUTUBE_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <YoutubeIcon className="size-4 mr-2" />
                                                YouTube
                                            </Button>
                                        </a>
                                        <a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <LinkedinIcon className="size-4 mr-2" />
                                                LinkedIn
                                            </Button>
                                        </a>
                                        <a href={REDDIT_URL} target="_blank" rel="noopener noreferrer" className="group/btn">
                                            <Button variant="secondary" size="lg" className="px-6 py-5 rounded-full border border-border hover:bg-white hover:text-black transition-all font-bold font-poppins">
                                                <RedditIcon className="size-4 mr-2" />
                                                Reddit
                                            </Button>
                                        </a>
                                    </div>

                                    <div className="flex flex-col items-center justify-center gap-3 text-xs text-foreground/40 font-poppins sm:flex-row sm:flex-wrap sm:gap-4">
                                        <span className="flex items-center gap-1.5"><Clock className="size-3.5" /> ~5 min to first deploy</span>
                                        <span className="hidden h-3 w-px bg-muted/90 sm:block" />
                                        <span className="flex items-center gap-1.5"><CheckCircle className="size-3.5" /> Free tier available</span>
                                        <span className="hidden h-3 w-px bg-muted/90 sm:block" />
                                        <span className="flex items-center gap-1.5"><Terminal className="size-3.5" /> Full SDK + Cloud access</span>
                                    </div>
                                </div>
                            </LinesPatternCardBody>
                        </LinesPatternCard>
                    </div>
                </section>

                {/* SECTION 9 , FAQ */}
                <section className="w-full pt-10 pb-12 lg:pt-12 lg:pb-16 bg-background" id="faq">
                    <div className="container mx-auto -mt-6 px-4">
                        <FaqsSection
                            title="Frequently Asked Questions"
                            description="Only the essentials developers ask before they register and ship."
                            questions={faqQuestions}
                            supportHref="https://cloud.nitrostack.ai/contact"
                            supportLabel="team"
                        />
                    </div>
                </section>

                {/* SECTION 10 , FINAL CTA (with id for #register) */}
                <div id="register" className="w-full flex min-h-[40vh] items-center justify-center p-4 scroll-mt-24">
                    <CallToAction
                        title="Build. Deploy. Ship."
                        description="48 hours. Real integrations. Production-ready MCP. Register now and start building."
                        buttons={[
                            { text: 'Apply for Register', href: REGISTER_URL, variant: 'default', target: '_blank', rel: 'noopener noreferrer' },
                            { text: 'Early Access', href: EARLY_ACCESS_URL, variant: 'outline', target: '_blank', rel: 'noopener noreferrer' },
                        ]}
                    />
                </div>
            </main>

            <Footer />

            <ContactModal
                isOpen={isContactOpen}
                onClose={() => setIsContactOpen(false)}
            />

            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
