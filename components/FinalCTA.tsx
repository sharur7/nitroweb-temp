'use client';

import React from 'react';
import { CallToAction } from "@/components/ui/cta-3";

const FinalCTA = () => {
    return (
        <div className="w-full flex min-h-[50vh] items-center justify-center p-4">
            <CallToAction
                title="Start Building Production MCP Servers"
                description="Open source framework. Enterprise-ready platform. Free to get started."
                buttons={[
                    { text: "Read Docs", href: "https://docs.nitrostack.ai", variant: "outline" },
                    { text: "Get Started", href: "https://docs.nitrostack.ai", variant: "default" },
                ]}
            />
        </div>
    );
};

export default FinalCTA;
