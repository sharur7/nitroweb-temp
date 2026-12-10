'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Box, ChevronDown, Cloud, MessageSquare, Wrench } from 'lucide-react';
import { GitHubStarLink } from '@/components/GitHubStarLink';
import { HEADER_SIGNUP_LABEL, HEADER_SIGNUP_URL } from '@/lib/signup-cta';
import GetDemoModal from '@/components/GetDemoModal';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { ProductMegaDropdown } from '@/components/ui/product-mega-dropdown';
import { track, trackWebCtaClicked } from '@/lib/posthog';

interface NavbarProps {
    onContactClick: () => void;
    /** Offset nav below the home-page creator program ticker */
    withTopTicker?: boolean;
}

export default function Navbar({ onContactClick, withTopTicker = false }: NavbarProps) {
    const [open, setOpen] = React.useState(false);
    const [productOpen, setProductOpen] = React.useState(false);
    const [mobileProductOpen, setMobileProductOpen] = React.useState(false);
    const [currentHash, setCurrentHash] = React.useState('');
    const [demoModalOpen, setDemoModalOpen] = React.useState(false);

    const pathname = usePathname();
    const productMenuRef = React.useRef<HTMLDivElement>(null);
    const hoverTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

    const trackHeaderSignup = React.useCallback(() => {
        const page = typeof window !== 'undefined' ? window.location.pathname : '/';
        track('core_product_cta_clicked', {
            source_page: page,
            source_section: 'navbar',
            cta_label: HEADER_SIGNUP_LABEL,
            destination: 'signup',
        });
        try {
            const url = new URL(HEADER_SIGNUP_URL);
            trackWebCtaClicked({
                cta_id: 'navbar_header_signup',
                destination: `${url.origin}${url.pathname}`,
                source_page: page,
                source_section: 'navbar',
                cta_label: HEADER_SIGNUP_LABEL,
            });
        } catch {
            /* ignore */
        }
    }, []);

    const productItems = React.useMemo(
        () => [
            { name: 'SDK', href: '/sdk', description: 'Build and ship MCP servers quickly.', icon: Wrench, eyebrow: 'Framework' },
            { name: 'Studio', href: '/studio', description: 'Visual IDE for testing and observability.', icon: Box, eyebrow: 'Developer Tools' },
            { name: 'Cloud', href: '/cloud', description: 'Deploy MCP infrastructure at scale.', icon: Cloud, eyebrow: 'Infrastructure' },
            { name: 'Chat', href: '/nitrochat', description: 'White-label AI chat frontend for MCP.', icon: MessageSquare, eyebrow: 'Interface' },
        ],
        []
    );

    const links = React.useMemo(
        () => [
            { name: 'Pricing', href: '/cloud/pricing' },
            { name: 'Docs', href: 'https://docs.nitrostack.ai' },
            { name: 'Blog', href: '/blog' },
            { name: 'Events', href: '/events' },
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
                'fixed left-0 right-0 z-[60] w-full border-b border-border bg-background/95 supports-[backdrop-filter]:bg-background/80 backdrop-blur-lg',
                withTopTicker ? 'top-9' : 'top-0',
                open && 'bg-background/90',
            )}
        >
            <nav className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 md:h-14">
                {/* Brand */}
                <div className="min-w-0 shrink">
                    <Link href="/" className="group flex min-w-0 items-center space-x-2">
                        <div className="relative h-8 w-8 shrink-0 transition-transform group-hover:scale-110">
                            <Image src="/logo.png" alt="NitroStack Logo" fill sizes="32px" className="object-contain" />
                        </div>
                        <span className="truncate text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-signal-blue sm:text-xl">NitroStack</span>
                    </Link>
                </div>

                {/* Desktop Nav + CTA (center aligned) */}
                <div className="hidden lg:flex flex-1 items-center justify-center">
                    <div className="flex items-center gap-2" ref={productMenuRef}>
                        <div
                            className="relative"
                            onMouseEnter={() => {
                                if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                                setProductOpen(true);
                            }}
                            onMouseLeave={() => {
                                hoverTimeoutRef.current = setTimeout(() => setProductOpen(false), 150);
                            }}
                        >
                            <button
                                type="button"
                                aria-expanded={productOpen}
                                onClick={() => setProductOpen((prev) => !prev)}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: cn(
                                        'text-sm font-bold px-4',
                                        ['/sdk', '/studio', '/cloud', '/nitrochat'].some((p) => pathname.startsWith(p))
                                            ? 'text-[#187CF4] bg-[#187CF4]/10'
                                            : 'text-foreground/90 hover:text-foreground'
                                    ),
                                })}
                            >
                                <span className="inline-flex items-center gap-1">
                                    Product
                                    <ChevronDown className={cn('h-4 w-4 transition-transform', productOpen && 'rotate-180')} />
                                </span>
                            </button>

                            <ProductMegaDropdown
                                open={productOpen}
                                items={productItems}
                                onSelect={() => setProductOpen(false)}
                            />
                        </div>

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
                                            : 'text-foreground/90 hover:text-foreground'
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

                <div className="hidden shrink-0 lg:flex lg:items-center lg:justify-end lg:gap-2">
                    <a
                        href={HEADER_SIGNUP_URL}
                        onClick={trackHeaderSignup}
                        className="flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#1565D8] bg-[#1565D8] px-4 py-2 text-sm font-bold leading-none text-primary-foreground transition-all hover:bg-[#1255B8]"
                    >
                        {HEADER_SIGNUP_LABEL}
                    </a>
                    <GitHubStarLink
                        className="group flex shrink-0 items-center space-x-2 whitespace-nowrap rounded-full border border-border bg-muted/70 px-4 py-2 transition-all hover:bg-muted/90"
                        onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}
                    />
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <a
                        href={HEADER_SIGNUP_URL}
                        onClick={trackHeaderSignup}
                        className="hidden min-h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#1565D8] bg-[#1565D8] px-4 text-sm font-bold leading-none text-primary-foreground transition-all hover:bg-[#1255B8] sm:flex"
                    >
                        {HEADER_SIGNUP_LABEL}
                    </a>
                    <Button
                        size="icon"
                        variant="outline"
                        onClick={() => setOpen(!open)}
                        className="size-10 rounded-full"
                        aria-label="Toggle navigation menu"
                    >
                        <MenuToggleIcon open={open} className="size-6" duration={300} />
                    </Button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'bg-background fixed left-0 right-0 z-50 flex-col overflow-y-auto border-y lg:hidden',
                    withTopTicker
                        ? 'top-[calc(2.25rem+4rem)] h-[calc(100dvh-2.25rem-4rem)] md:top-[calc(2.25rem+3.5rem)] md:h-[calc(100dvh-2.25rem-3.5rem)]'
                        : 'top-16 h-[calc(100dvh-4rem)] md:top-14 md:h-[calc(100dvh-3.5rem)]',
                    open ? 'flex' : 'hidden',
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
                                className: 'justify-start text-lg font-bold text-foreground/80',
                            })}
                        >
                            <span className="inline-flex items-center gap-2">
                                Product
                                <ChevronDown className={cn('h-4 w-4 transition-transform', mobileProductOpen && 'rotate-180')} />
                            </span>
                        </button>

                        {mobileProductOpen && (
                            <div className="rounded-xl border border-border bg-muted/70 p-3">
                                {productItems.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        className="mb-1 block rounded-lg px-3 py-3 hover:bg-muted/70 last:mb-0"
                                        onClick={() => {
                                            setOpen(false);
                                            setMobileProductOpen(false);
                                        }}
                                    >
                                        <div className="flex items-center gap-2 text-sm font-bold text-foreground">
                                            <item.icon className="h-4 w-4 text-[#187CF4]" />
                                            {item.name}
                                        </div>
                                        <div className="text-xs text-foreground/55">{item.description}</div>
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
                                            : 'text-foreground/80'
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
                        <a
                            href={HEADER_SIGNUP_URL}
                            onClick={() => {
                                trackHeaderSignup();
                                setOpen(false);
                            }}
                            className="flex w-full items-center justify-center rounded-full border border-[#1565D8] bg-[#1565D8] px-4 py-6 text-center text-lg font-bold text-primary-foreground transition-colors hover:bg-[#1255B8]"
                        >
                            {HEADER_SIGNUP_LABEL}
                        </a>
                        <GitHubStarLink
                            className="group flex w-full items-center justify-center space-x-2 rounded-full bg-primary px-4 py-6 text-lg font-bold text-primary-foreground transition-colors hover:bg-primary/90"
                            iconSize={20}
                            iconClassName="mr-0 text-primary-foreground group-hover:text-primary-foreground"
                            labelClassName="text-lg font-bold text-primary-foreground group-hover:text-primary-foreground"
                            countClassName="text-lg font-bold text-primary-foreground group-hover:text-primary-foreground"
                            onClick={() => {
                                track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' });
                                setOpen(false);
                            }}
                        />
                    </div>
                </div>
            </div>

            <GetDemoModal
                open={demoModalOpen}
                onOpenChange={setDemoModalOpen}
                sourcePage={pathname}
                sourceSection="navbar"
            />
        </header>
    );
}
