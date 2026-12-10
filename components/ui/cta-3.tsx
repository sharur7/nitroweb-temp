'use client';

import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { isCloudConsoleDestination, defaultWebCtaIdFromPath } from "@/lib/web-cta";
import { trackWebCtaClicked } from "@/lib/posthog";

interface CTAButton {
    text: string;
    href: string;
    variant?: "default" | "outline" | "secondary" | "ghost" | "link";
    icon?: React.ReactNode;
    onClick?: () => void;
    target?: string;
    rel?: string;
    /** Optional extra classes for this button (e.g. allow a long label to wrap on mobile). */
    className?: string;
    /** Stable id for `web_cta_clicked` when href is cloud.nitrostack.ai */
    web_cta_id?: string;
    web_cta_source_section?: string;
}

interface CallToActionProps {
    title?: string;
    description?: string;
    buttons?: CTAButton[];
    // Keep these for backward compatibility if needed, but array is preferred
    primaryButton?: CTAButton;
    secondaryButton?: CTAButton;
}

export function CallToAction({
    title = "Let your plans shape the future.",
    description = "Start your free trial today. No credit card required.",
    buttons,
    primaryButton,
    secondaryButton
}: CallToActionProps) {
    const pathname = usePathname() ?? '/';

    // If buttons array is provided, use it. Otherwise fall back to primary/secondary for compatibility.
    const displayButtons = buttons || [
        secondaryButton || { text: "Contact Sales", href: "#", variant: "outline" },
        primaryButton || { text: "Get Started", href: "#", variant: "default" }
    ].filter(Boolean) as CTAButton[];

    const handleAnchorClick = (
        href: string,
        ctaLabel: string,
        userOnClick: (() => void) | undefined,
        webCtaId: string | undefined,
        webCtaSourceSection: string | undefined,
    ) => {
        userOnClick?.();
        if (!isCloudConsoleDestination(href)) return;
        const url = new URL(href);
        trackWebCtaClicked({
            cta_id: webCtaId ?? defaultWebCtaIdFromPath(pathname),
            destination: `${url.origin}${url.pathname}`,
            source_page: pathname,
            source_section: webCtaSourceSection ?? 'cta_strip',
            cta_label: ctaLabel,
        });
    };

    return (
        <div className="relative mx-auto flex w-full max-w-4xl flex-col justify-between gap-y-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,rgb(var(--foreground-rgb,255,255,255)/.08),transparent)] px-4 py-8">
            <PlusIcon
                className="absolute top-[-12.5px] left-[-11.5px] z-[1] size-6 text-foreground/20"
                strokeWidth={1}
            />
            <PlusIcon
                className="absolute top-[-12.5px] right-[-11.5px] z-[1] size-6 text-foreground/20"
                strokeWidth={1}
            />
            <PlusIcon
                className="absolute bottom-[-12.5px] left-[-11.5px] z-[1] size-6 text-foreground/20"
                strokeWidth={1}
            />
            <PlusIcon
                className="absolute right-[-11.5px] bottom-[-12.5px] z-[1] size-6 text-foreground/20"
                strokeWidth={1}
            />

            <div className="-inset-y-6 pointer-events-none absolute left-0 w-px border-l border-border" />
            <div className="-inset-y-6 pointer-events-none absolute right-0 w-px border-r border-border" />

            <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed border-border/50" />

            <div className="space-y-0 font-poppins text-center">
                <h2 className="text-balance text-3xl font-bold leading-[0.95] sm:text-4xl md:text-5xl font-poppins text-foreground">
                    {title}
                </h2>
                <p className="mt-5 max-w-xl mx-auto text-sm text-muted-foreground font-poppins">
                    {description}
                </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4">
                {displayButtons.map((btn, idx) => (
                    <Button
                        key={idx}
                        variant={btn.variant || (idx === displayButtons.length - 1 ? "default" : "outline")}
                        asChild
                        className={cn(
                            "w-full sm:w-auto font-poppins px-8 py-6 rounded-full transition-all duration-300 cursor-pointer",
                            (btn.variant === "default" || (!btn.variant && idx === displayButtons.length - 1))
                                ? "bg-white text-black hover:bg-[#187CF4] hover:text-foreground font-bold shadow-brand-medium"
                                : "border-border text-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-foreground font-semibold",
                            btn.className
                        )}
                    >
                        <a
                            href={btn.href}
                            onClick={() =>
                                handleAnchorClick(
                                    btn.href,
                                    btn.text,
                                    btn.onClick,
                                    btn.web_cta_id,
                                    btn.web_cta_source_section,
                                )
                            }
                            target={btn.target}
                            rel={btn.rel}
                        >
                            {btn.icon && <span className="mr-2">{btn.icon}</span>}
                            {btn.text}
                            {!btn.icon && idx === displayButtons.length - 1 && <ArrowRightIcon className="size-4 ml-1" />}
                        </a>
                    </Button>
                ))}
            </div>
        </div>
    );
}
