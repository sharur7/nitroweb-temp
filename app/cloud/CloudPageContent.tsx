'use client';

import React, { useState } from 'react';
import Navbar from '@/components/Navbar';
import LogoChain from '@/components/LogoChain';
import Community from '@/components/Community';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { TestimonialsSection } from '@/components/ui/testimonials-with-marquee';
import CloudHeroSection from '@/components/ui/cloud-hero-section';
import Bento3Section from '@/components/ui/bento-monochrome-1';
import WhyChooseCloud from '@/components/WhyChooseCloud';
import { CallToAction } from '@/components/ui/cta-3';

const fallbackTestimonials = [
    {
        text: "We went from 'git push' to a live MCP endpoint in under 2 minutes. The scale-to-zero means we're not paying for idle servers anymore. Finally.",
        author: { name: "Alex Rivera", handle: "@arivera_dev", avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop" }
    },
    {
        text: "NitroCloud feels like the Vercel moment for MCP. Push code, get a URL, it just works. We stopped managing infrastructure and started shipping features.",
        author: { name: "Sarah Jenkins", handle: "@sjenkins_tech", avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop" }
    },
    {
        text: "JWT rotation, encrypted secrets, RBAC—all handled. We used to spend two sprints on auth infrastructure. Now it's a checkbox.",
        author: { name: "David Chen", handle: "@dchen_ai", avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop" }
    },
    {
        text: "The ClickHouse dashboards showed us a tool that was adding 400ms to every request. Found it in the first 5 minutes of using monitoring. Paid for itself immediately.",
        author: { name: "Maya Patel", handle: "@mpatel_cloud", avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2070&auto=format&fit=crop" }
    }
];

interface CloudPageContentProps {
    testimonials?: Array<{ author: { name: string; handle: string; avatar: string }; text: string; href?: string }>;
    logos?: Array<{ src: string; alt: string }>;
}

export default function CloudPageContent({ testimonials, logos }: CloudPageContentProps) {
    const [isContactOpen, setIsContactOpen] = useState(false);

    const displayTestimonials = testimonials && testimonials.length > 0 ? testimonials : fallbackTestimonials;

    return (
        <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
            <Navbar onContactClick={() => setIsContactOpen(true)} />

            <main>
                <CloudHeroSection
                    previewImage="/assets/cloud.png"
                    badge={{ text: "NEW", subtext: "NitroCloud Infrastructure is here" }}
                    title={
                        <>
                            The Serverless Platform for{' '}
                            <span
                                className="sm:whitespace-nowrap"
                                style={{
                                    background: 'linear-gradient(135deg, #187CF4, #05A3FD)',
                                    WebkitBackgroundClip: 'text',
                                    WebkitTextFillColor: 'transparent',
                                    backgroundClip: 'text',
                                }}
                            >
                                MCP&nbsp;at&nbsp;Scale
                            </span>
                        </>
                    }
                    description="git push and your MCP server is live. Automatic scaling, custom domains, HTTPS—you write the logic, NitroCloud runs it. Zero DevOps."
                    ctaPrimary={{ text: "Get started", href: "https://cloud.nitrostack.ai/auth/login" }}
                    ctaSecondary={{ text: "Read docs", href: "https://docs.nitrostack.ai" }}
                />

                <LogoChain logos={logos} />

                <section id="features">
                    <Bento3Section />
                </section>

                <WhyChooseCloud />

                <Community
                    title="Join the NitroCloud Community"
                    description="Developers deploying MCP servers at scale. Early access, deployment tips, and infrastructure feedback."
                />

                <TestimonialsSection
                    title="What Developers Are Saying"
                    description="Real feedback from teams running MCP servers on NitroCloud."
                    testimonials={displayTestimonials}
                />

                <section className="relative py-12 md:py-20 flex items-center justify-center border-t border-border/50 overflow-hidden" id="early-access">
                    <CallToAction
                        title="Your MCP server, running in seconds."
                        description="Scale-to-zero, auto SSL, custom domains. Zero DevOps."
                        buttons={[
                            { text: "Read Documents", href: "https://docs.nitrostack.ai", variant: "outline", target: "_blank", rel: "noopener noreferrer" },
                            {
                                text: "Get started",
                                href: "https://cloud.nitrostack.ai/auth/login",
                                variant: "default",
                                target: "_blank",
                                rel: "noopener noreferrer",
                                web_cta_id: 'cloud_page_early_access_get_started',
                                web_cta_source_section: 'early_access',
                            },
                        ]}
                    />
                </section>
            </main>

            <Footer />
            <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
            <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
        </div>
    );
}
