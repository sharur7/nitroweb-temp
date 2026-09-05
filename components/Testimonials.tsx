import React from 'react';
import { TestimonialsSection } from "@/components/ui/testimonials-with-marquee";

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
    if (!testimonials?.length) return null;

    return (
        <TestimonialsSection
            title={title}
            description={description}
            testimonials={testimonials}
        />
    );
};

export default Testimonials;
