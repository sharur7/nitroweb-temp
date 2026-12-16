'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github, Mail, MapPin } from 'lucide-react';
import { DiscordIcon, XIcon, YoutubeIcon, LinkedinIcon } from '@/components/ui/icons';
import { track } from '@/lib/posthog';
import { ThemeToggle } from '@/components/ThemeToggle';

export const data = {
    brand: {
        name: 'NitroStack',
        description:
            'The declarative framework for production Model Context Protocol servers. Build, test, deploy, and serve AI-native tools with confidence.',
        logo: '/assets/white_logo.png',
    },
    contact: {
        email: 'contact@nitrostack.ai',
        address: 'San Francisco, CA',
    },
};

export const socialLinks = [
    { icon: XIcon, label: 'X', href: 'https://x.com/nitrostackai' },
    { icon: Github, label: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack' },
    { icon: DiscordIcon, label: 'Discord', href: 'https://discord.gg/QkYesRzU4r' },
    { icon: YoutubeIcon, label: 'YouTube', href: 'https://www.youtube.com/@nitrostack' },
    { icon: LinkedinIcon, label: 'LinkedIn', href: 'https://linkedin.com/company/nitrostack-ai/' },
];

export const productLinks = [
    { text: 'NitroStack SDK', href: '/sdk' },
    { text: 'NitroStudio', href: '/studio' },
    { text: 'NitroCloud', href: '/cloud' },
    { text: 'NitroChat', href: '/nitrochat' },
];

export const resourceLinks = [
    { text: 'Documentation', href: 'https://docs.nitrostack.ai' },
    { text: 'Templates', href: '/templates' },
    { text: 'Use Cases', href: '/use-cases' },
    { text: 'Case Studies', href: '/case-studies' },
    { text: 'Events', href: '/events' },
    { text: 'Creators', href: '/creators' },
    { text: 'Creator Builds', href: '/creator-builds' },
    { text: 'API Reference', href: 'https://docs.nitrostack.ai/docs/api-reference' },
    { text: 'Contact us', href: `mailto:${data.contact.email}` },
    { text: 'GitHub', href: 'https://github.com/nitrocloudofficial/nitrostack' },
];

export const programLinks = [
    { text: 'University Program', href: '/university' },
    { text: 'Students Program', href: '/students-program' },
    { text: 'Creator Pass', href: '/pass' },
    { text: 'MoonPack', href: '/moonpack' },
    { text: 'NitroStack × MCP To The Moon', href: '/mcptothemoon' },
];

const contactInfo = [
    { icon: Mail, text: data.contact.email },
    { icon: MapPin, text: data.contact.address, isAddress: true },
];

export default function Footer() {
    return (
        <footer className="bg-secondary dark:bg-secondary/20 mt-8 w-full place-self-end rounded-t-xl">
            <div className="mx-auto max-w-screen-xl px-4 pt-12 pb-6 sm:px-6 lg:px-8 lg:pt-16">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
                    {/* Brand Column */}
                    <div>
                        <div className="text-primary flex justify-center gap-2 sm:justify-start items-center">
                            <div className="relative w-8 h-8">
                                <Image
                                    src={data.brand.logo}
                                    alt="NitroStack Logo"
                                    fill
                                    sizes="32px"
                                    className="object-contain rounded-full invert dark:invert-0"
                                />
                            </div>
                            <span className="text-2xl font-semibold text-foreground">
                                {data.brand.name}
                            </span>
                        </div>

                        <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left text-sm">
                            {data.brand.description}
                        </p>

                        <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8 flex-wrap">
                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-foreground hover:text-foreground/70 transition"
                                        onClick={() => {
                                            if (label === 'GitHub') {
                                                track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'footer' });
                                            }
                                        }}
                                    >
                                        <span className="sr-only">{label}</span>
                                        <Icon className="size-5" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Link Columns */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-4">
                        <div className="text-center sm:text-left">
                            <p className="text-sm font-medium text-foreground">Product</p>
                            <ul className="mt-6 space-y-4 text-sm">
                                {productLinks.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link
                                            className="text-secondary-foreground/70 hover:text-foreground transition"
                                            href={href}
                                        >
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center sm:text-left">
                            <p className="text-sm font-medium text-foreground">Programs</p>
                            <ul className="mt-6 space-y-4 text-sm">
                                {programLinks.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link
                                            className="text-secondary-foreground/70 hover:text-foreground transition"
                                            href={href}
                                            onClick={() => {
                                                track('footer_program_link_clicked', {
                                                    source_page: typeof window !== 'undefined' ? window.location.pathname : '',
                                                    source_section: 'footer',
                                                    link_text: text,
                                                    destination: href,
                                                });
                                            }}
                                        >
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center sm:text-left">
                            <p className="text-sm font-medium text-foreground">Resources</p>
                            <ul className="mt-6 space-y-4 text-sm">
                                {resourceLinks.map(({ text, href }) => (
                                    <li key={text}>
                                        <Link
                                            className="text-secondary-foreground/70 hover:text-foreground transition"
                                            href={href}
                                            onClick={() => {
                                                if (text === 'Documentation') {
                                                    track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'footer', link_text: 'Documentation' });
                                                } else if (text === 'GitHub') {
                                                    track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'footer' });
                                                }
                                            }}
                                        >
                                            {text}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        <div className="text-center sm:text-left">
                            <p className="text-sm font-medium text-foreground">Contact Us</p>
                            <ul className="mt-6 space-y-4 text-sm">
                                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                                    <li key={text}>
                                        <a
                                            className="flex items-center justify-center gap-1.5 sm:justify-start"
                                            href={isAddress ? '#' : `mailto:${text}`}
                                        >
                                            <Icon className="text-foreground size-4 shrink-0" />
                                            {isAddress ? (
                                                <address className="text-secondary-foreground/70 -mt-0.5 min-w-0 flex-1 not-italic transition">
                                                    {text}
                                                </address>
                                            ) : (
                                                <span className="text-secondary-foreground/70 min-w-0 flex-1 transition [overflow-wrap:anywhere]">
                                                    {text}
                                                </span>
                                            )}
                                        </a>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="mt-12 border-t border-border pt-6">
                    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between sm:items-center">
                        <div className="flex flex-wrap items-center justify-center gap-3 sm:justify-start">
                            <ThemeToggle />
                            <p className="text-sm text-secondary-foreground/70">
                                &copy; 2026 {data.brand.name}
                            </p>
                        </div>
                        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 sm:justify-end">
                            <Link
                                href="/terms"
                                className="text-sm text-secondary-foreground/70 transition hover:text-foreground"
                            >
                                Terms
                            </Link>
                            <Link
                                href="/privacy"
                                className="text-sm text-secondary-foreground/70 transition hover:text-foreground"
                            >
                                Privacy
                            </Link>
                            <Link
                                href="/dpa"
                                className="text-sm text-secondary-foreground/70 transition hover:text-foreground"
                            >
                                DPA
                            </Link>
                            <p className="text-sm text-secondary-foreground/70">
                                All rights reserved.
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
}
