'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Box, ChevronDown, Cloud, Github, MessageSquare, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { track } from '@/lib/posthog';

interface NavbarProps {
    onContactClick: () => void;
}

export default function Navbar({ onContactClick }: NavbarProps) {
    const [open, setOpen] = React.useState(false);
    const [productOpen, setProductOpen] = React.useState(false);
    const [mobileProductOpen, setMobileProductOpen] = React.useState(false);
    const [currentHash, setCurrentHash] = React.useState('');
    const pathname = usePathname();
    const productMenuRef = React.useRef<HTMLDivElement>(null);

    const productItems = React.useMemo(
        () => [
            { name: 'SDK', href: '/sdk', description: 'Build and ship MCP servers quickly.', icon: Wrench },
            { name: 'Studio', href: '/studio', description: 'Visual IDE for testing and observability.', icon: Box },
            { name: 'Cloud', href: '/cloud', description: 'Deploy MCP infrastructure at scale.', icon: Cloud },
            { name: 'Chat', href: '/nitrochat', description: 'White-label AI chat frontend for MCP.', icon: MessageSquare },
        ],
        []
    );

    const links = React.useMemo(
        () => [
            { name: 'Templates', href: '/templates' },
            { name: 'Pricing', href: '/cloud/pricing' },
            { name: 'Docs', href: 'https://docs.nitrostack.ai' },
            { name: 'Blog', href: '/blog' },
        ],
        []
    );

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (productMenuRef.current && !productMenuRef.current.contains(event.target as Node)) {
                setProductOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    React.useEffect(() => {
        setProductOpen(false);
    }, [pathname]);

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

    React.useEffect(() => {
        const updateHash = () => setCurrentHash(window.location.hash || '');
        updateHash();
        window.addEventListener('hashchange', updateHash);
        return () => window.removeEventListener('hashchange', updateHash);
    }, []);

    const isActiveLink = (href: string) => {
        if (href.startsWith('http')) return false;
        if (href.startsWith('/#')) {
            const sectionHash = href.replace('/', '');
            return pathname === '/' && currentHash === sectionHash;
        }
        if (href.startsWith('#')) {
            return currentHash === href;
        }
        return pathname === href || pathname.startsWith(`${href}/`);
    };

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-[60] w-full border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg',
                open && 'bg-background/90',
            )}
        >
            <nav className="flex h-16 w-full max-w-6xl mx-auto items-center justify-between px-6 md:h-14">
                {/* Brand */}
                <div className="w-[220px]">
                    <Link href="/" className="flex items-center space-x-2 group shrink-0">
                        <div className="relative w-8 h-8 transition-transform group-hover:scale-110">
                            <Image src="/logo.png" alt="NitroStack Logo" fill sizes="32px" className="object-contain" />
                        </div>
                        <span className="text-xl font-bold tracking-tight text-white group-hover:text-signal-blue transition-colors">NitroStack</span>
                    </Link>
                </div>

                {/* Desktop Nav + CTA (center aligned) */}
                <div className="hidden md:flex flex-1 items-center justify-center">
                    <div className="flex items-center gap-2" ref={productMenuRef}>
                        <button
                            type="button"
                            onClick={() => setProductOpen((prev) => !prev)}
                            className={buttonVariants({
                                variant: 'ghost',
                                className: cn('text-sm font-bold px-4 text-white/90 hover:text-white'),
                            })}
                        >
                            <span className="inline-flex items-center gap-1">
                                Product
                                <ChevronDown className={cn('h-4 w-4 transition-transform', productOpen && 'rotate-180')} />
                            </span>
                        </button>

                        {productOpen && (
                            <div className="absolute top-14 left-1/2 z-[70] w-[360px] -translate-x-1/2 rounded-2xl border border-white/10 bg-black/95 p-3 shadow-2xl backdrop-blur-xl">
                                {productItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="mb-1 block rounded-xl px-3 py-3 transition-colors hover:bg-white/5 last:mb-0"
                                        onClick={() => setProductOpen(false)}
                                    >
                                        <div className="flex items-center gap-2 text-sm font-bold text-white">
                                            <item.icon className="h-4 w-4 text-[#187CF4]" />
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-white/55">{item.description}</div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.href}
                                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: cn(
                                        'text-sm font-bold px-4',
                                        isActiveLink(link.href)
                                            ? 'text-[#187CF4] bg-[#187CF4]/10'
                                            : 'text-white/90 hover:text-white'
                                    ),
                                })}
                                onClick={() => {
                                    if (link.href.startsWith('#')) setCurrentHash(link.href);
                                    if (link.href === 'https://docs.nitrostack.ai') {
                                        track('activation_docs_link_clicked', { source_page: window.location.pathname, source_section: 'navbar', link_text: link.name });
                                    }
                                }}
                            >
                                {link.name}
                            </Link>
                        ))}

                    </div>
                </div>

                <div className="hidden md:flex w-[220px] items-center justify-end gap-2">
                    <Link
                        href="https://cloud.nitrostack.ai/contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                            buttonVariants({
                                variant: 'outline',
                                className: 'text-sm font-bold h-10 px-5 rounded-full border-white/20 hover:bg-white/10',
                            })
                        )}
                    >
                        Contact Us
                    </Link>
                    <Link
                        href="https://github.com/nitrocloudofficial/nitrostack"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-white/5 hover:bg-white/10 border border-white/10 rounded-full px-4 py-2 transition-all group"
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
                        <button
                            type="button"
                            onClick={() => setMobileProductOpen((prev) => !prev)}
                            className={buttonVariants({
                                variant: 'ghost',
                                className: 'justify-start text-lg font-bold text-white/80',
                            })}
                        >
                            <span className="inline-flex items-center gap-2">
                                Product
                                <ChevronDown className={cn('h-4 w-4 transition-transform', mobileProductOpen && 'rotate-180')} />
                            </span>
                        </button>

                        {mobileProductOpen && (
                            <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                {productItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="mb-1 block rounded-lg px-3 py-3 hover:bg-white/5 last:mb-0"
                                        onClick={() => {
                                            setOpen(false);
                                            setMobileProductOpen(false);
                                        }}
                                    >
                                        <div className="flex items-center gap-2 text-sm font-bold text-white">
                                            <item.icon className="h-4 w-4 text-[#187CF4]" />
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-white/55">{item.description}</div>
                                    </Link>
                                ))}
                            </div>
                        )}

                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: cn(
                                        'justify-start text-lg font-bold',
                                        isActiveLink(link.href)
                                            ? 'text-[#187CF4] bg-[#187CF4]/10'
                                            : 'text-white/80'
                                    ),
                                })}
                                onClick={() => {
                                    if (link.href.startsWith('#')) setCurrentHash(link.href);
                                    if (link.href.startsWith('/#')) setCurrentHash(link.href.replace('/', ''));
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
                            <Link href="https://cloud.nitrostack.ai/contact" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>
                                Contact Us
                            </Link>
                        </Button>
                        <Button asChild className="w-full text-lg font-bold py-6 rounded-full">
                            <Link href="https://github.com/nitrocloudofficial/nitrostack" target="_blank" rel="noopener noreferrer" onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}>
                                <Github size={20} className="mr-2" /> GitHub
                            </Link>
                        </Button>
                    </div>
                </div>
            </div>
        </header>
    );
}
