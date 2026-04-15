import { ArrowRightIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ReactNode } from "react";

interface CallToActionProps {
    title?: string;
    description?: string;
    primaryButton?: {
        text: string;
        href: string;
        onClick?: () => void;
    };
    secondaryButton?: {
        text: string;
        href: string;
        onClick?: () => void;
    };
}

export function CallToAction({
    title = "Let your plans shape the future.",
    description = "Start your free trial today. No credit card required.",
    primaryButton = { text: "Get Started", href: "#" },
    secondaryButton = { text: "Contact Sales", href: "#" }
}: CallToActionProps) {
    return (
        <div className="relative mx-auto flex w-full max-w-3xl flex-col justify-between gap-y-6 border-y bg-[radial-gradient(35%_80%_at_25%_0%,rgb(var(--foreground-rgb,255,255,255)/.08),transparent)] px-4 py-8">
            <PlusIcon className="absolute top-[-12.5px] left-[-11.5px] z-[1] size-6 text-foreground/20" strokeWidth={1} />
            <PlusIcon className="absolute top-[-12.5px] right-[-11.5px] z-[1] size-6 text-foreground/20" strokeWidth={1} />
            <PlusIcon className="absolute bottom-[-12.5px] left-[-11.5px] z-[1] size-6 text-foreground/20" strokeWidth={1} />
            <PlusIcon className="absolute right-[-11.5px] bottom-[-12.5px] z-[1] size-6 text-foreground/20" strokeWidth={1} />

            <div className="pointer-events-none absolute left-0 -inset-y-6 w-px border-l border-border" />
            <div className="pointer-events-none absolute right-0 -inset-y-6 w-px border-r border-border" />
            <div className="-z-10 absolute top-0 left-1/2 h-full border-l border-dashed border-border/50" />

            <div className="space-y-1">
                <h2 className="text-center font-bold text-2xl md:text-3xl font-heading text-foreground">
                    {title}
                </h2>
                <p className="text-center text-muted-foreground font-body">
                    {description}
                </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                {secondaryButton && (
                    <Button variant="outline" asChild className="w-full sm:w-auto border-border hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-foreground font-body cursor-pointer">
                        <a href={secondaryButton.href}>{secondaryButton.text}</a>
                    </Button>
                )}
                {primaryButton && (
                    <Button asChild className="w-full sm:w-auto bg-white text-black hover:bg-[#187CF4] hover:text-foreground font-bold font-body cursor-pointer">
                        <a href={primaryButton.href}>
                            {primaryButton.text} <ArrowRightIcon className="size-4 ml-1" />
                        </a>
                    </Button>
                )}
            </div>
        </div>
    );
}
