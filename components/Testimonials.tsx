'use client';

import React from 'react';
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";

const fallbackTestimonials = [
    {
        author: {
            name: "Emma Thompson",
            handle: "@emmaai",
            avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop&crop=face"
        },
        text: "NitroStack SDK's decorator API and Zod schemas meant zero runtime type errors from day one. Our team shipped a production MCP server in under a week,security review included.",
        href: "https://twitter.com/emmaai"
    },
    {
        author: {
            name: "David Park",
            handle: "@davidtech",
            avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
        },
        text: "From git push to a live MCP server with custom domain in under 90 seconds. NitroCloud's scale-to-zero cut our infrastructure costs by 60% in the first quarter.",
        href: "https://twitter.com/davidtech"
    },
    {
        author: {
            name: "Sofia Rodriguez",
            handle: "@sofiaml",
            avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop&crop=face"
        },
        text: "NitroStudio's Ops Canvas showed us a tool call adding 400ms per request,found it in 30 seconds, optimized it in an hour. The visual debugging alone justified switching our entire workflow."
    },
    {
        author: {
            name: "James Liu",
            handle: "@jamesliu_dev",
            avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
        },
        text: "We shipped a branded AI chatbot to enterprise customers in 4 days using NitroChat. Full SSE streaming, security headers, rate limiting,our compliance team approved it on first review.",
        href: "https://twitter.com/jamesliu_dev"
    },
    {
        author: {
            name: "Priya Sharma",
            handle: "@priyasharma",
            avatar: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=150&h=150&fit=crop&crop=face"
        },
        text: "We evaluated building our own MCP toolchain,SDK, IDE, hosting, chat client. NitroStack replaced what would have been 6 months of internal platform work with a single, integrated ecosystem."
    }
];

interface TestimonialsProps {
    title?: string;
    description?: string;
    testimonials?: Array<{
        author: { name: string; handle: string; avatar: string };
        text: string;
        href?: string;
    }>;
}

const Testimonials = ({
    title = "Trusted by Developers and Enterprise Teams",
    description = "Teams building and deploying production MCP applications at scale with NitroStack.",
    testimonials,
}: TestimonialsProps) => {
    return (
        <TestimonialsSection
            title={title}
            description={description}
            testimonials={testimonials && testimonials.length > 0 ? testimonials : fallbackTestimonials}
        />
    );
};

export default Testimonials;
