'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Github } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { useScroll } from '@/components/ui/use-scroll';
import { track } from '@/lib/posthog';

interface NavbarProps {
    onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
    const [open, setOpen] = React.useState(false);
    const scrolled = useScroll(10);
    const stars = 1240;

    const links = [
        { name: 'Product', href: '/#products' },
        { name: 'Features', href: '#features' },
        { name: 'Templates', href: '/templates' },
        { name: 'Docs', href: 'https://docs.nitrostack.ai' },
        { name: 'Blog', href: 'https://blog.nitrostack.ai' },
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
                'fixed top-0 left-0 right-0 z-[60] mx-auto w-full max-w-6xl border-b border-transparent transition-all duration-300 md:transition-all md:ease-out',
                'bg-transparent',
                {
                    'bg-background/95 supports-[backdrop-filter]:bg-background/50 border-border backdrop-blur-lg md:top-4 md:max-w-5xl md:shadow md:rounded-full md:border':
                        scrolled && !open,
                    'bg-background/90 top-0 max-w-full rounded-none': open,
                },
            )}
        >
            <nav
                className={cn(
                    'flex h-16 w-full items-center justify-between px-6 md:h-14 md:transition-all md:ease-out',
                    {
                        'md:px-4': scrolled,
                    },
                )}
            >
                {/* Brand */}
                <Link href="/" className="flex items-center space-x-2 group shrink-0">
                    <div className="relative w-8 h-8 transition-transform group-hover:scale-110">
                        <Image src="/logo.png" alt="NitroStack Logo" fill sizes="32px" className="object-contain" />
                    </div>
                    <span className="text-xl font-bold tracking-tight text-white group-hover:text-signal-blue transition-colors">NitroStack</span>
                </Link>

                {/* Desktop Links */}
                <div className="hidden items-center gap-2 md:flex">
                    {links.map((link, i) => (
                        <Link
                            key={i}
                            href={link.href}
                            className={buttonVariants({ variant: 'ghost', className: 'text-sm font-bold text-white/90 hover:text-white px-4' })}
                            onClick={() => {
                                if (link.href === 'https://docs.nitrostack.ai') {
                                    track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'navbar', link_text: link.name });
                                }
                            }}
                        >
                            {link.name}
                        </Link>
                    ))}

                    <div className="h-4 w-[1px] bg-white/10 mx-2" />

                    <Link
                        href="/cloud"
                        className={cn(buttonVariants({ variant: 'outline', className: 'text-sm font-bold h-10 px-5 rounded-full border-white/20 hover:bg-white/10' }))}
                    >
                        Cloud
                    </Link>
                    <Link
                        href="https://github.com/nitrostack/nitrostack"
                        target="_blank"
                        className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-2 transition-all group ml-1"
                        onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}
                    >
                        <Github size={16} className="text-white/80 group-hover:text-white" />
                        <span className="text-sm font-bold text-white/80 group-hover:text-white">GitHub</span>
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <Button size="icon" variant="outline" onClick={() => setOpen(!open)} className="md:hidden size-10 rounded-full">
                    <MenuToggleIcon open={open} className="size-6" duration={300} />
                </Button>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'bg-background/95 fixed top-16 right-0 bottom-0 left-0 z-50 flex flex-col overflow-hidden border-y md:hidden',
                    open ? 'block' : 'hidden',
                )}
            >
                <div
                    data-slot={open ? 'open' : 'closed'}
                    className={cn(
                        'data-[slot=open]:animate-in data-[slot=open]:zoom-in-95 data-[slot=closed]:animate-out data-[slot=closed]:zoom-out-95 ease-out',
                        'flex h-full w-full flex-col justify-between gap-y-2 p-6',
                    )}
                >
                    <div className="grid gap-y-2">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: 'justify-start text-lg font-bold text-white/80',
                                })}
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
                    <div className="flex flex-col gap-3">
                        <Button asChild variant="outline" className="w-full text-lg font-bold py-6 rounded-full">
                            <Link href="/cloud" onClick={() => setOpen(false)}>
                                Cloud
                            </Link>
                        </Button>
                        <Button asChild className="w-full text-lg font-bold py-6 rounded-full">
                            <Link
                                href="https://github.com/nitrostack/nitrostack"
                                target="_blank"
                                onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}
                            >
                                <Github size={20} className="mr-2" /> GitHub
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
