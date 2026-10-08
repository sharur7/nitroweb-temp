import React from 'react';
import { Bot, Search, Headset, ShoppingCart, Workflow, Database } from "lucide-react";
import { GlowingEffect } from "@/components/ui/glowing-effect";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

const useCaseData = [
    {
        icon: <Bot className="h-4 w-4 text-foreground" />,
        title: "Autonomous AI Agents",
        description: "Agents that execute database queries, API calls, and business actions through authenticated MCP tools with full audit trails and enterprise governance.",
        area: "md:[grid-area:1/1/2/7] xl:[grid-area:1/1/2/5]",
    },
    {
        icon: <Headset className="h-4 w-4 text-foreground" />,
        title: "Customer-Facing AI Chat",
        description: "White-label NitroChat deployments for support, product guidance, and enterprise knowledge bases. Fully branded and production-ready.",
        area: "md:[grid-area:1/7/2/13] xl:[grid-area:1/5/2/9]",
    },
    {
        icon: <Search className="h-4 w-4 text-foreground" />,
        title: "Enterprise Internal Tooling",
        description: "Expose databases, CRMs, and internal dashboards as MCP tools. Conversational access to business systems with proper authentication and RBAC.",
        area: "md:[grid-area:2/1/3/7] xl:[grid-area:1/9/2/13]",
    },
    {
        icon: <ShoppingCart className="h-4 w-4 text-foreground" />,
        title: "E-Commerce & Retail",
        description: "Product discovery, order tracking, and inventory management as MCP tools. AI that connects directly to your backend systems and business logic.",
        area: "md:[grid-area:2/7/3/13] xl:[grid-area:2/1/3/5]",
    },
    {
        icon: <Workflow className="h-4 w-4 text-foreground" />,
        title: "DevOps & Infrastructure",
        description: "CI/CD orchestration, infrastructure monitoring, and deployment management through conversational MCP commands with role-based access control.",
        area: "md:[grid-area:3/1/4/7] xl:[grid-area:2/5/3/9]",
    },
    {
        icon: <Database className="h-4 w-4 text-foreground" />,
        title: "Data & Analytics",
        description: "ETL pipelines, dashboards, and business analytics as MCP resources. AI assistants that query, monitor, and visualize your data in real time.",
        area: "md:[grid-area:3/7/4/13] xl:[grid-area:2/9/3/13]",
    },
];

const UseCases = () => {
    return (
        <section className="w-full py-12 lg:py-20 bg-background" id="use-cases">
            <div className="container mx-auto px-4">
                <div className="flex flex-col items-center text-center gap-8 mb-12">
                    <Badge variant="outline" className="bg-muted/70 text-foreground border-border px-4 py-1 rounded-full text-sm font-bold font-poppins">
                        Use Cases
                    </Badge>
                    <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                        Powering AI Applications Across Industries
                    </h2>
                    <p className="mt-5 max-w-xl text-sm text-muted-foreground font-poppins">
                        From autonomous agents to customer-facing AI: production MCP applications running at enterprise scale.
                    </p>
                </div>

                <ul className="grid grid-cols-1 grid-rows-none gap-4 md:grid-cols-12 md:grid-rows-3 lg:gap-4 xl:grid-rows-2 max-w-7xl mx-auto">
                    {useCaseData.map((item, index) => (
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

interface GridItemProps {
    area: string;
    icon: React.ReactNode;
    title: string;
    description: React.ReactNode;
}

const GridItem = ({ area, icon, title, description }: GridItemProps) => {
    return (
        <li className={cn("min-h-[14rem] list-none", area)}>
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
                    <div className="relative flex flex-1 flex-col justify-between gap-3 font-poppins">
                        <div className="w-fit rounded-lg border-[0.75px] border-border bg-muted/70 p-2">
                            {icon}
                        </div>
                        <div className="space-y-3">
                            <h3 className="pt-0.5 text-xl leading-[1.375rem] font-bold tracking-tight md:text-2xl text-foreground">
                                {title}
                            </h3>
                            <p className="text-sm leading-[1.125rem] md:text-base md:leading-[1.375rem] text-foreground/50 font-medium">
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </li>
    );
};

export default UseCases;
