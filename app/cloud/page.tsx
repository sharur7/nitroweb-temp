'use client';

import React, { useState } from 'react';
import CloudNavbar from '@/components/CloudNavbar';
import LogoChain from '@/components/LogoChain';
import Community from '@/components/Community';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';
import { Server, Zap, Cpu, Lock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { FeatureShowcase } from '@/components/ui/feature-showcase';
import { TestimonialsSection } from '@/components/ui/testimonials-with-marquee';
import { HeroSplineBackground } from '@/components/ui/3d-hero-section-boxes';
import CloudHeroSection from '@/components/ui/cloud-hero-section';
import { cn } from '@/lib/utils';
import Link from 'next/link';
import Bento3Section from '@/components/ui/bento-monochrome-1';
import WhyChooseCloud from '@/components/WhyChooseCloud';
import { CallToAction } from '@/components/ui/cta-3';

/* ─── TESTIMONIALS DATA ─── */
const testimonials = [
    {
        text: "We went from 'git push' to a live MCP endpoint in under 2 minutes. The scale-to-zero means we're not paying for idle servers anymore. Finally.",
        author: {
            name: "Alex Rivera",
            handle: "@arivera_dev",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=2070&auto=format&fit=crop"
        }
    },
    {
        text: "NitroCloud feels like the Vercel moment for MCP. Push code, get a URL, it just works. We stopped managing infrastructure and started shipping features.",
        author: {
            name: "Sarah Jenkins",
            handle: "@sjenkins_tech",
            avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop"
        }
    },
    {
        text: "JWT rotation, encrypted secrets, RBAC—all handled. We used to spend two sprints on auth infrastructure. Now it's a checkbox.",
        author: {
            name: "David Chen",
            handle: "@dchen_ai",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop"
        }
    },
    {
        text: "The ClickHouse dashboards showed us a tool that was adding 400ms to every request. Found it in the first 5 minutes of using monitoring. Paid for itself immediately.",
        author: {
            name: "Maya Patel",
            handle: "@mpatel_cloud",
            avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=2070&auto=format&fit=crop"
        }
    }
];

export default function CloudPage() {
    const [isContactOpen, setIsContactOpen] = useState(false);

    return (
        <div className="bg-black text-white selection:bg-signal-blue selection:text-white min-h-screen">
            <CloudNavbar onContactClick={() => setIsContactOpen(true)} />

            <main>
                {/* ─── HERO: Headline + Subtext ─── */}
                <CloudHeroSection
                    previewImage="/assets/cloud.png"
                    badge={{ text: "NEW", subtext: "NitroCloud Infrastructure is here" }}
                    title={
                        <>
                            The Serverless Platform for{' '}
                            <span
                                className="whitespace-nowrap"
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
                    ctaPrimary={{ text: "Apply for Early Access", href: "https://cloud.nitrostack.ai/early-access" }}
                    ctaSecondary={{ text: "Sign up", href: "https://cloud.nitrostack.ai/auth/login" }}
                />

                {/* ─── CLIENT LOCO CHAIN ─── */}
                <LogoChain />

                {/* ─── FEATURES & WHY NITRO CLOUD (BENTO) ─── */}
                <section id="features">
                    <Bento3Section />
                </section>

                {/* ─── WHY CHOOSE NITROCLOUD ─── */}
                <WhyChooseCloud />

                {/* ─── JOIN US (Community) ─── */}
                <Community
                    title="Join the NitroCloud Community"
                    description="Developers deploying MCP servers at scale. Early access, deployment tips, and infrastructure feedback."
                />

                {/* ─── TESTIMONIALS ─── */}
                <TestimonialsSection
                    title="What Developers Are Saying"
                    description="Real feedback from teams running MCP servers on NitroCloud."
                    testimonials={testimonials}
                />

                {/* ─── FINAL CTA ─── */}
                <section className="relative py-12 md:py-20 flex items-center justify-center border-t border-white/5 overflow-hidden" id="early-access">
                    <CallToAction
                        title="Your MCP server, running in seconds."
                        description="Scale-to-zero, auto SSL, custom domains. Zero DevOps."
                        buttons={[
                            { text: "Read Documents", href: "https://docs.nitrostack.ai", variant: "outline" },
                            { text: "Apply for Early Access", href: "https://cloud.nitrostack.ai/early-access", variant: "default" },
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
