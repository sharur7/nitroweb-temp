'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { track, trackOutbound } from '@/lib/posthog';

interface CloudNavbarProps {
    onContactClick: () => void;
}

export default function CloudNavbar({ onContactClick }: CloudNavbarProps) {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);

    const links = [
        { name: 'Products', href: '/#products' },
        { name: 'Pricing', href: '/cloud/pricing' },
        { name: 'Documents', href: 'https://docs.nitrostack.ai' },
        { name: 'Blogs', href: 'https://blog.nitrostack.ai' },
        { name: 'Early Access', href: 'https://cloud.nitrostack.ai/early-access' },
    ];

    React.useEffect(() => {
        if (open) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => {
            document.body.style.overflow = '';
        };
    }, [open]);

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-[60] mx-auto w-full max-w-7xl border-b border-transparent transition-all duration-300 md:transition-all md:ease-out',
                'bg-transparent',
                {
                    'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-white/10 backdrop-blur-lg md:top-4 md:max-w-5xl md:shadow md:rounded-full md:border':
                        scrolled && !open,
                    'bg-background/90 top-0 max-w-full rounded-none': open,
                },
            )}
        >
            <nav className="flex h-16 w-full items-center justify-between px-6 max-w-7xl mx-auto md:h-14">
                {/* Brand */}
                <Link href="/" className="flex items-center space-x-2 group shrink-0">
                    <div className="relative w-8 h-8 transition-transform group-hover:scale-110">
                        <Image src="/logo.png" alt="NitroStack Logo" fill sizes="32px" className="object-contain" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white group-hover:text-signal-blue transition-colors">NitroStack</span>
                </Link>

                {/* Desktop Links (Center) */}
                <div className="hidden items-center gap-1 lg:flex">
                    {links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.href}
                            className={cn(buttonVariants({ variant: 'ghost' }), "text-sm font-bold text-white/70 hover:text-white px-3")}
                            onClick={() => {
                                if (link.href === 'https://docs.nitrostack.ai') {
                                    track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'navbar', link_text: link.name });
                                }
                            }}
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Desktop CTAs (Right) */}
                <div className="hidden items-center gap-3 md:flex">
                    <Link
                        href="https://cloud.nitrostack.ai/contact"
                        className={cn(buttonVariants({ variant: 'ghost' }), "text-sm font-bold text-white/70 hover:text-white px-3 transition-colors bg-transparent hover:bg-white/5")}
                    >
                        Contact Us
                    </Link>
                    <Link
                        href="https://cloud.nitrostack.ai/auth/signup"
                        className={cn(buttonVariants({ variant: 'default' }), "text-sm font-bold h-9 px-6 rounded-full bg-white text-black hover:bg-white/90")}
                        onClick={() => trackOutbound('activation_external_signup_clicked', { destination_url: 'https://cloud.nitrostack.ai/auth/signup', source_page: window.location.pathname, source_section: 'navbar', cta_label: 'Sign up' })}
                    >
                        Sign up
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <Button size="icon" variant="outline" onClick={() => setOpen(!open)} className="lg:hidden size-10 rounded-full border-white/10">
                    <MenuToggleIcon open={open} className="size-6 text-white" duration={300} />
                </Button>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'bg-background fixed top-16 right-0 bottom-0 left-0 z-50 flex flex-col overflow-hidden md:hidden transition-all duration-300',
                    open ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none',
                )}
            >
                <div className="flex h-full w-full flex-col justify-between p-6">
                    <div className="grid gap-y-4">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className="text-2xl font-bold text-white/80 hover:text-white"
                                onClick={() => {
                                    if (link.href === 'https://docs.nitrostack.ai') {
                                        track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'navbar', link_text: link.name });
                                    }
                                    setOpen(false);
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                    <div className="flex flex-col gap-3 mb-10">
                        <Link href="https://cloud.nitrostack.ai/contact" className="text-2xl font-bold text-white/80 hover:text-white" onClick={() => setOpen(false)}>
                            Contact Us
                        </Link>
                        <Button asChild className="w-full text-lg font-bold py-6 rounded-2xl bg-white text-black hover:bg-white/90">
                            <Link
                                href="https://cloud.nitrostack.ai/auth/signup"
                                onClick={() => {
                                    trackOutbound('activation_external_signup_clicked', { destination_url: 'https://cloud.nitrostack.ai/auth/signup', source_page: window.location.pathname, source_section: 'navbar', cta_label: 'Sign up' });
                                    setOpen(false);
                                }}
                            >
                                Sign up
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
