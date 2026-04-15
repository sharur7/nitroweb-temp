import React from "react";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";

type FaqItem = {
    id: string;
    title: string;
    content: string;
};

interface FaqsSectionProps {
    title?: string;
    description?: string;
    questions?: FaqItem[];
    supportHref?: string;
    supportLabel?: string;
}

const defaultQuestions: FaqItem[] = [
    {
        id: "item-1",
        title: "What is Efferd?",
        content:
            "Efferd is a collection of beautifully crafted Shadcn UI blocks and components, designed to help developers build modern websites with ease.",
    },
    {
        id: "item-2",
        title: "Who can benefit from Efferd?",
        content:
            "Efferd is built for founders, product teams, and agencies that want to accelerate idea validation and delivery.",
    },
    {
        id: "item-3",
        title: "What features does Efferd include?",
        content:
            "Efferd offers a collaborative workspace where you can design and build beautiful web applications, with reusable UI blocks, deployment automation, and comprehensive analytics all in one place.",
    },
    {
        id: "item-4",
        title: "Can I customize components in Efferd?",
        content:
            "Yes. Efferd offers editable design systems and code scaffolding so you can tailor blocks to your brand and workflow.",
    },
];

export function FaqsSection({
    title = "Frequently Asked Questions",
    description = "Here are some common questions and answers you might encounter.",
    questions = defaultQuestions,
    supportHref = "#",
    supportLabel = "customer support team",
}: FaqsSectionProps) {
    return (
        <div className="mx-auto w-full max-w-5xl space-y-7 px-4 pt-10">
            <div className="space-y-2">
                <h2 className="text-3xl font-bold md:text-4xl text-foreground">{title}</h2>
                <p className="text-foreground/60 max-w-2xl">{description}</p>
            </div>
            <Accordion
                type="single"
                collapsible
                className="w-full -space-y-px rounded-lg bg-white/[0.02]"
                defaultValue={questions[0]?.id}
            >
                {questions.map((item) => (
                    <AccordionItem
                        value={item.id}
                        key={item.id}
                        className="relative border-x border-border first:rounded-t-lg first:border-t last:rounded-b-lg last:border-b"
                    >
                        <AccordionTrigger className="cursor-pointer px-4 py-4 text-[15px] leading-6 text-foreground transition-colors hover:no-underline">
                            {item.title}
                        </AccordionTrigger>
                        <AccordionContent className="pb-4 px-4 text-foreground/60">
                            {item.content}
                        </AccordionContent>
                    </AccordionItem>
                ))}
            </Accordion>
            <p className="text-foreground/60">
                Can&apos;t find what you&apos;re looking for? Contact our{" "}
                <a href={supportHref} target="_blank" rel="noopener noreferrer" className="cursor-pointer text-[#187CF4] hover:underline">
                    {supportLabel}
                </a>
            </p>
        </div>
    );
}
