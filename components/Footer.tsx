'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
    Github,
    Twitter,
    Youtube,
    Linkedin,
    Mail,
    MapPin,
    Phone,
} from 'lucide-react';

const data = {
    twitterLink: 'https://x.com/nitrostackai',
    githubLink: 'https://github.com/nitrostackai',
    youtubeLink: 'https://www.youtube.com/@nitrostackai',
    linkedinLink: 'https://linkedin.com/company/nitrostack-ai',
    discordLink: 'https://discord.com/users/1454065732751986851',
    product: {
        sdk: '#products',
        studio: '#products',
        cloud: '#products',
        chat: '#products',
    },
    resources: {
        docs: 'https://docs.nitrostack.ai',
        templates: '#templates',
        api: '#',
        github: 'https://github.com/nitrostackai',
    },
    company: {
        about: '#',
        blog: '/blogs',
        careers: '#',
        contact: '#',
    },
    contact: {
        email: 'hello@nitrostack.ai',
        phone: '+1 (800) NITRO',
        address: 'San Francisco, CA',
    },
    brand: {
        name: 'NitroStack',
        description:
            'The declarative framework for production Model Context Protocol servers. Build, test, deploy, and serve AI-native tools with confidence.',
        logo: '/assets/white_logo.png',
    },
};

const socialLinks = [
    { icon: Twitter, label: 'X / Twitter', href: data.twitterLink },
    { icon: Github, label: 'GitHub', href: data.githubLink },
    { icon: Youtube, label: 'YouTube', href: data.youtubeLink },
    { icon: Linkedin, label: 'LinkedIn', href: data.linkedinLink },
];

const productLinks = [
    { text: 'SDK', href: data.product.sdk },
    { text: 'Studio', href: data.product.studio },
    { text: 'Cloud', href: data.product.cloud },
    { text: 'Chat', href: data.product.chat },
];

const resourceLinks = [
    { text: 'Documentation', href: data.resources.docs },
    { text: 'Templates', href: data.resources.templates },
    { text: 'API Reference', href: data.resources.api },
    { text: 'GitHub', href: data.resources.github },
];

const companyLinks = [
    { text: 'About', href: data.company.about },
    { text: 'Blog', href: data.company.blog },
    { text: 'Careers', href: data.company.careers },
    { text: 'Contact', href: data.company.contact },
];

const contactInfo = [
    { icon: Mail, text: data.contact.email },
    { icon: Phone, text: data.contact.phone },
    { icon: MapPin, text: data.contact.address, isAddress: true },
];

export default function Footer() {
    return (
        <footer className="bg-secondary dark:bg-secondary/20 mt-16 w-full place-self-end rounded-t-xl">
            <div className="mx-auto max-w-screen-xl px-4 pt-16 pb-6 sm:px-6 lg:px-8 lg:pt-24">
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
                                    className="object-contain rounded-full"
                                />
                            </div>
                            <span className="text-2xl font-semibold text-foreground">
                                {data.brand.name}
                            </span>
                        </div>

                        <p className="text-foreground/50 mt-6 max-w-md text-center leading-relaxed sm:max-w-xs sm:text-left">
                            {data.brand.description}
                        </p>

                        <ul className="mt-8 flex justify-center gap-6 sm:justify-start md:gap-8">
                            {socialLinks.map(({ icon: Icon, label, href }) => (
                                <li key={label}>
                                    <Link
                                        href={href}
                                        className="text-primary hover:text-primary/80 transition"
                                    >
                                        <span className="sr-only">{label}</span>
                                        <Icon className="size-6" />
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Link Columns */}
                    <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 md:grid-cols-4 lg:col-span-2">
                        <div className="text-center sm:text-left">
                            <p className="text-lg font-medium">Product</p>
                            <ul className="mt-8 space-y-4 text-sm">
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
                            <p className="text-lg font-medium">Resources</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {resourceLinks.map(({ text, href }) => (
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
                            <p className="text-lg font-medium">Company</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {companyLinks.map(({ text, href }) => (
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
                            <p className="text-lg font-medium">Contact Us</p>
                            <ul className="mt-8 space-y-4 text-sm">
                                {contactInfo.map(({ icon: Icon, text, isAddress }) => (
                                    <li key={text}>
                                        <a
                                            className="flex items-center justify-center gap-1.5 sm:justify-start"
                                            href="#"
                                        >
                                            <Icon className="text-primary size-5 shrink-0 shadow-sm" />
                                            {isAddress ? (
                                                <address className="text-secondary-foreground/70 -mt-0.5 flex-1 not-italic transition">
                                                    {text}
                                                </address>
                                            ) : (
                                                <span className="text-secondary-foreground/70 flex-1 transition">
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
                <div className="mt-12 border-t pt-6">
                    <div className="text-center sm:flex sm:justify-between sm:text-left">
                        <p className="text-sm">
                            <span className="block sm:inline">All rights reserved.</span>
                        </p>

                        <p className="text-secondary-foreground/70 mt-4 text-sm transition sm:order-first sm:mt-0">
                            &copy; 2026 {data.brand.name}
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
