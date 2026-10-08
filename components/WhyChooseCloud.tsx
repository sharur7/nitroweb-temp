'use client';

import React from 'react';
import { Rocket, Globe, Shield, BarChart3, GitBranch, Layers } from 'lucide-react';
import { GlowingEffect } from '@/components/ui/glowing-effect';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';

const whyChooseData = [
    {
        icon: <Rocket className="h-4 w-4 text-foreground" />,
        title: 'One-Click Deployments',
        description:
            'GitHub, CLI, or ZIP: pick your source and push. Automatic containerization, registry push, Knative rollout. From code to production without touching a Dockerfile.',
        area: 'md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]',
    },
    {
        icon: <Layers className="h-4 w-4 text-foreground" />,
        title: 'Scale-to-Zero Infrastructure',
        description:
            'Zero to thousands of instances, automatically. Pay for milliseconds of compute, not idle servers. No capacity planning, no over-provisioning, no surprises on your bill.',
        area: 'md:[grid-area:1/7/2/13] xl:[grid-area:1/5/2/9]',
    },
    {
        icon: <Shield className="h-4 w-4 text-foreground" />,
        title: 'Enterprise-Grade Security',
        description:
            'AES-256 encrypted secrets, OAuth 2.1 with JWT rotation, and RBAC with four roles. Compliance you can show auditors, not build from scratch.',
        area: 'md:[grid-area:2/1/3/7] xl:[grid-area:1/9/2/13]',
    },
    {
        icon: <Globe className="h-4 w-4 text-foreground" />,
        title: 'Custom Domains & Auto SSL',
        description:
            'Bring your domain, get automatic Let\'s Encrypt certificates. HSTS, TLS 1.3, and a free *.nitrocloud.ai subdomain per project. Enterprise branding without the infrastructure work.',
        area: 'md:[grid-area:2/7/3/13] xl:[grid-area:2/1/3/5]',
    },
    {
        icon: <BarChart3 className="h-4 w-4 text-foreground" />,
        title: 'Real-Time Monitoring',
        description:
            'ClickHouse-powered dashboards with 30-second granularity. CPU, memory, network, request analytics, SSE log streaming. Know what\'s happening before your users do.',
        area: 'md:[grid-area:3/1/4/7] xl:[grid-area:2/5/3/9]',
    },
    {
        icon: <GitBranch className="h-4 w-4 text-foreground" />,
        title: 'GitHub-Native Workflow',
        description:
            'Connect a repo, pick a branch, enable auto-deploy on push. Environment variables, webhooks, deployment history. The Git workflow your team already uses.',
        area: 'md:[grid-area:3/7/4/13] xl:[grid-area:2/9/3/13]',
    },
];

interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
    return (
        <li className={cn('min-h-[14rem] list-none', area)}>
            <div className="relative h-full rounded-[1.25rem] border-[0.75px] border-border p-2 md:rounded-[1.5rem] md:p-3">
                <GlowingEffect
                    spread={40}
                    glow={true}
                    disabled={false}
                    proximity={64}
                    inactiveZone={0.01}
                    borderWidth={3}
                    variant="blue"
                />
                <div className="relative flex h-full flex-col justify-between gap-6 overflow-hidden rounded-xl border-[0.75px] border-border/50 bg-card p-6 shadow-sm dark:shadow-[0px_0px_27px_0px_rgba(45,45,45,0.3)] md:p-8">
                    <div className="relative flex flex-1 flex-col justify-between gap-3">
                        <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted/70 p-2">
                            {icon}
                        </div>
                        <div className="space-y-3">
                            <h3 className="pt-0.5 text-xl leading-[1.375rem] font-bold tracking-tight md:text-2xl text-foreground">
                                {title}
                            </h3>
                            <p className="text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-foreground/50">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

const WhyChooseCloud = () => {
    return (
        <section className="w-full py-16 lg:py-24 bg-background" id="why-nitrocloud">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center gap-8 mb-20">
                    <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold">
                        Why NitroCloud
                    </Badge>
                    <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-foreground max-w-4xl leading-tight">
                        Why Teams Deploy on NitroCloud
                    </h2>
                    <p className="text-lg text-foreground/50 max-w-2xl leading-relaxed">
                        The infrastructure layer that lets you ship MCP servers without hiring an ops team.
                    </p>
                </div>

                <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:grid-rows-2 max-w-7xl mx-auto">
                    {whyChooseData.map((item, index) => (
                        <GridItem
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
    );
};

export default WhyChooseCloud;
