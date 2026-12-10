'use client';

import React from 'react';
import { CallToAction } from "@/components/ui/cta-3";
import { track } from '@/lib/posthog';

interface FinalCTAProps {
    /** Optional override for the primary button (label/destination). Defaults to the original "Get Started". */
    primary?: { text: string; href: string; className?: string };
}

const FinalCTA = ({ primary }: FinalCTAProps = {}) => {
    return (
        <div className="w-full flex min-h-[40vh] items-center justify-center p-4">
            <CallToAction
                title="Start Building Production MCP Servers"
                description="Open source framework. Enterprise-ready platform. Free to get started."
                buttons={[
                    {
                        text: "Read Docs",
                        href: "https://docs.nitrostack.ai",
                        variant: "outline",
                        onClick: () => track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'final_cta', link_text: 'Read Docs' }),
                    },
                    {
                        text: primary?.text ?? "Get Started",
                        href: primary?.href ?? "https://cloud.nitrostack.ai/auth/signup",
                        className: primary?.className,
                        variant: "default",
                        web_cta_id: 'final_cta_get_started',
                        web_cta_source_section: 'final_cta',
                        onClick: () => track('core_product_cta_clicked', { source_page: window.location.pathname, source_section: 'final_cta', cta_label: primary?.text ?? 'Get Started', destination: 'signup' }),
                    },
                ]}
            />
        </div>
    );
};

export default FinalCTA;
