'use client';

import React from 'react';
import { CallToAction } from "@/components/ui/cta-3";
import { track } from '@/lib/posthog';

const FinalCTA = () => {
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
                        text: "Get Started",
                        href: "https://docs.nitrostack.ai",
                        variant: "default",
                        onClick: () => track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'final_cta', link_text: 'Get Started' }),
                    },
                ]}
            />
        </div>
    );
};

export default FinalCTA;
