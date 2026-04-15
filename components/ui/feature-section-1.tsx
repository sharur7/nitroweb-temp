import * as React from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface Feature {
    icon: React.ReactNode;
    title: string;
    description: string;
}

interface CTAButton {
    text: string;
    href: string;
    icon?: React.ReactNode;
    variant?: "default" | "outline";
}

export interface FeatureSectionProps extends React.HTMLAttributes<HTMLElement> {
    mainIcon: React.ReactNode;
    title: string;
    subtitle: string;
    features: Feature[];
    callToAction?: {
        title: string;
        description: string;
        buttons: CTAButton[];
    };
}

const FeatureSection = React.forwardRef<HTMLElement, FeatureSectionProps>(
    ({ mainIcon, title, subtitle, features, callToAction, className, ...props }, ref) => (
        <section
            ref={ref}
            className={cn("container mx-auto max-w-7xl py-12 sm:py-24", className)}
            {...props}
        >
            <div className="flex flex-col items-center text-center">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-xl bg-[#187CF4]/10 text-[#187CF4]">
                    {mainIcon}
                </div>
                <h1 className="text-3xl font-bold tracking-tight text-foreground sm:text-5xl">
                    {title}
                </h1>
                <p className="mt-4 max-w-2xl text-lg text-foreground/60">{subtitle}</p>
            </div>

            <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-8 text-left sm:mt-20 lg:max-w-none lg:grid-cols-2">
                {features.map((feature, index) => (
                    <div key={index} className="flex gap-x-6">
                        <div className="flex h-10 w-10 flex-none items-center justify-center rounded-lg bg-[#187CF4]/10 text-[#187CF4]">
                            {feature.icon}
                        </div>
                        <div>
                            <h3 className="text-base font-semibold leading-7 text-foreground">
                                {feature.title}
                            </h3>
                            <p className="mt-1 text-base leading-7 text-foreground/60">
                                {feature.description}
                            </p>
                        </div>
                    </div>
                ))}
            </div>

            {callToAction && (
                <div className="mt-16 rounded-2xl border border-border bg-white/[0.02] p-8 text-center sm:mt-20">
                    <h2 className="text-xl font-semibold tracking-tight text-foreground">
                        {callToAction.title}
                    </h2>
                    <p className="mt-2 text-foreground/60">{callToAction.description}</p>
                    <div className="mt-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
                        {callToAction.buttons.map((btn, i) => (
                            <Button
                                key={i}
                                variant={btn.variant ?? "outline"}
                                asChild
                                className="w-full sm:w-auto cursor-pointer"
                            >
                                <a
                                    href={btn.href}
                                    target={btn.href.startsWith("http") ? "_blank" : undefined}
                                    rel={btn.href.startsWith("http") ? "noopener noreferrer" : undefined}
                                >
                                    {btn.icon && <span className="mr-2">{btn.icon}</span>}
                                    {btn.text}
                                </a>
                            </Button>
                        ))}
                    </div>
                </div>
            )}
        </section>
    )
);
FeatureSection.displayName = "FeatureSection";

export { FeatureSection };
