'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import {
    BookOpen,
    Box,
    Building2,
    CalendarDays,
    ChevronDown,
    Cloud,
    LayoutTemplate,
    MessageSquare,
    Newspaper,
    Rocket,
    Scale,
    Sparkles,
    Wrench,
    Workflow,
    Handshake,
    Users,
    type LucideIcon,
} from 'lucide-react';
import { GitHubStarLink } from '@/components/GitHubStarLink';
import { HEADER_SIGNUP_LABEL, HEADER_SIGNUP_URL } from '@/lib/signup-cta';
import GetDemoModal from '@/components/GetDemoModal';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { ProductMegaDropdown } from '@/components/ui/product-mega-dropdown';
import { NavMegaMenu, type MegaMenuConfig } from '@/components/landing/NavMegaMenu';
import SiteInteractions from '@/components/landing/SiteInteractions';
import { track, trackWebCtaClicked } from '@/lib/posthog';

export type NavbarVariant = 'default' | 'enterprise';

interface NavbarProps {
    onContactClick: () => void;
    /** Offset nav below the home-page creator program ticker */
    withTopTicker?: boolean;
    /**
     * Kept for compatibility. Every page now gets the same nav:
     * Product / Solutions / Resources / Customers / Pricing + Log in / Sign up.
     * Docs lives under Resources, so it is not repeated in the top bar.
     */
    variant?: NavbarVariant;
}

type NavMenu = {
    key: string;
    label: string;
    title?: string;
    description?: string;
    items: { name: string; href: string; description: string; icon: LucideIcon; eyebrow?: string; preview?: MegaMenuConfig['items'][number]['preview'] }[];
    activePaths: string[];
    layout?: MegaMenuConfig['layout'];
    featured?: MegaMenuConfig['featured'];
};

/** Landing-page ("enterprise") menus: rows of illustrated cards for Product, Solutions and Resources. */
const ENTERPRISE_MENUS: NavMenu[] = [
    {
        key: 'product',
        label: 'Product',
        layout: 'cards',
        activePaths: ['/sdk', '/studio', '/cloud', '/nitrochat'],
        items: [
            { name: 'SDK', href: '/sdk', description: 'Open-source framework for typed MCP servers.', icon: Wrench, preview: 'sdk' },
            { name: 'Studio', href: '/studio', description: 'Desktop IDE to run and trace your server.', icon: Box, preview: 'studio' },
            { name: 'Cloud', href: '/cloud', description: 'Managed hosting with push to deploy.', icon: Cloud, preview: 'cloud' },
            { name: 'Chat', href: '/nitrochat', description: 'White-label AI chat for customers.', icon: MessageSquare, preview: 'chat' },
            { name: 'MCP Workflow', href: '/mcp-workflow', description: 'From first tool to production.', icon: Workflow, preview: 'workflow' },
        ],
    },
    {
        key: 'solutions',
        label: 'Solutions',
        layout: 'cards',
        activePaths: ['/use-cases', '/startup-program', '/compare', '/free-pocs'],
        items: [
            { name: 'Enterprise', href: '/#enterprise', description: 'Dedicated nodes, SLAs, RBAC, and audit logs.', icon: Building2, preview: 'enterprise' },
            { name: 'Use cases', href: '/use-cases', description: 'MCP servers teams run in production.', icon: Sparkles, preview: 'usecases' },
            { name: 'Startups', href: '/startup-program', description: 'Credits and support for early teams.', icon: Rocket, preview: 'startups' },
            { name: 'Compare', href: '/compare', description: 'How NitroStack differs from other MCP tools.', icon: Scale, preview: 'compare' },
            { name: 'Free POC', href: '/free-pocs', description: 'Our engineers build your first server with you.', icon: Handshake, preview: 'poc' },
        ],
    },
    {
        key: 'resources',
        label: 'Resources',
        layout: 'cards',
        activePaths: ['/blog', '/events', '/templates', '/mcptothemoon', '/moonpack'],
        items: [
            { name: 'Documentation', href: 'https://docs.nitrostack.ai', description: 'Quickstarts, SDK reference, and guides.', icon: BookOpen, preview: 'docs' },
            { name: 'Templates', href: '/templates', description: 'Start from a production-ready server.', icon: LayoutTemplate, preview: 'templates' },
            { name: 'Blog', href: '/blog', description: 'Engineering notes and MCP guides.', icon: Newspaper, preview: 'blog' },
            { name: 'Events', href: '/events', description: 'Buildathons, workshops, and meetups.', icon: CalendarDays, preview: 'events' },
            { name: 'MCP To The Moon', href: '/mcptothemoon', description: 'Join the community and claim your MoonPack.', icon: Users, preview: 'community' },
        ],
    },
];

// eslint-disable-next-line @typescript-eslint/no-unused-vars
export default function Navbar({ onContactClick, withTopTicker = false, variant }: NavbarProps) {
    // One nav across the site (see NavbarProps.variant).
    const isEnterprise = true;
    const [open, setOpen] = React.useState(false);
    const [openMenu, setOpenMenu] = React.useState<string | null>(null);
    const [mobileOpenMenu, setMobileOpenMenu] = React.useState<string | null>(null);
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

    const menus = React.useMemo<NavMenu[]>(() => {
        const product: NavMenu = {
            key: 'product',
            label: 'Product',
            items: productItems,
            activePaths: ['/sdk', '/studio', '/cloud', '/nitrochat'],
        };
        if (!isEnterprise) return [product];
        return ENTERPRISE_MENUS;
    }, [isEnterprise, productItems]);

    const links = React.useMemo(
        () =>
            isEnterprise
                ? [
                      { name: 'Customers', href: '/case-studies' },
                      { name: 'Pricing', href: '/cloud/pricing' },
                  ]
                : [
                      { name: 'Pricing', href: '/cloud/pricing' },
                      { name: 'Docs', href: 'https://docs.nitrostack.ai' },
                      { name: 'Blog', href: '/blog' },
                      { name: 'Events', href: '/events' },
                  ],
        [isEnterprise]
    );

    React.useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (productMenuRef.current && !productMenuRef.current.contains(event.target as Node)) {
                setOpenMenu(null);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    React.useEffect(() => {
        setOpenMenu(null);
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
                isEnterprise && 'border-foreground/[0.06] supports-[backdrop-filter]:bg-background/60',
                withTopTicker ? 'top-9' : 'top-0',
                open && 'bg-background/90',
            )}
        >
            <nav
                className={cn(
                    'mx-auto flex h-16 w-full items-center justify-between gap-3 px-4 sm:px-6 md:h-14',
                    isEnterprise ? 'max-w-[1320px] sm:px-8' : 'max-w-6xl'
                )}
            >
                {/* Brand */}
                <div className={cn('min-w-0', isEnterprise ? 'lg:shrink-0' : 'shrink')}>
                    <Link href="/" className="group flex min-w-0 items-center space-x-2">
                        <div className="relative h-8 w-8 shrink-0 transition-transform group-hover:scale-110">
                            <Image src="/logo.png" alt="NitroStack Logo" fill sizes="32px" className="object-contain" />
                        </div>
                        <span className="truncate text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-signal-blue sm:text-xl">NitroStack</span>
                    </Link>
                </div>

                {/* Desktop tabs, right-aligned next to the CTAs; the logo stays on the left */}
                <div className="hidden lg:flex flex-1 items-center justify-end">
                    <div className={cn('flex items-center', isEnterprise ? 'gap-1' : 'gap-2')} ref={productMenuRef}>
                        {menus.map((menu) => (
                            <div
                                key={menu.key}
                                className="relative"
                                onMouseEnter={() => {
                                    if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
                                    setOpenMenu(menu.key);
                                }}
                                onMouseLeave={() => {
                                    hoverTimeoutRef.current = setTimeout(() => setOpenMenu(null), 150);
                                }}
                            >
                                <button
                                    type="button"
                                    aria-expanded={openMenu === menu.key}
                                    onClick={() => setOpenMenu((prev) => (prev === menu.key ? null : menu.key))}
                                    className={buttonVariants({
                                        variant: 'ghost',
                                        className: isEnterprise
                                            ? cn(
                                                  'h-8 rounded-full px-3 text-sm font-normal transition-colors hover:bg-[#187CF4]/10 hover:text-[#187CF4] dark:hover:text-[#7FB8FF]',
                                                  openMenu === menu.key ? 'bg-[#187CF4]/10 text-[#187CF4] dark:text-[#7FB8FF]' : 'text-foreground/70'
                                              )
                                            : cn(
                                                  'text-sm font-bold px-4',
                                                  menu.activePaths.some((p) => pathname.startsWith(p))
                                                      ? 'text-[#187CF4] bg-[#187CF4]/10'
                                                      : 'text-foreground/90 hover:text-foreground'
                                              ),
                                    })}
                                >
                                    <span className="inline-flex items-center gap-1">
                                        {menu.label}
                                        <ChevronDown className={cn(isEnterprise ? 'h-3.5 w-3.5 opacity-70' : 'h-4 w-4', 'transition-transform', openMenu === menu.key && 'rotate-180')} />
                                    </span>
                                </button>

                                {isEnterprise ? (
                                    <NavMegaMenu
                                        open={openMenu === menu.key}
                                        menu={{ key: menu.key, label: menu.label, items: menu.items, activePaths: menu.activePaths, layout: menu.layout ?? 'featured', featured: menu.featured }}
                                        onSelect={() => setOpenMenu(null)}
                                    />
                                ) : (
                                    <ProductMegaDropdown
                                        open={openMenu === menu.key}
                                        items={menu.items.map((i) => ({ ...i, eyebrow: i.eyebrow ?? '' }))}
                                        title={menu.title}
                                        description={menu.description}
                                        onSelect={() => setOpenMenu(null)}
                                    />
                                )}
                            </div>
                        ))}

                        {links.map((link, i) => (
                            <Link
                                key={i}
                                href={link.href}
                                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: isEnterprise
                                        ? 'h-8 rounded-full px-3 text-sm font-normal text-foreground/70 transition-colors hover:bg-[#187CF4]/10 hover:text-[#187CF4] dark:hover:text-[#7FB8FF]'
                                        : cn(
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

                <div className="hidden shrink-0 lg:ml-3 lg:flex lg:items-center lg:justify-end lg:gap-2">
                    {isEnterprise ? (
                        <>
                            <a
                                href="https://cloud.nitrostack.ai/auth/login"
                                onClick={() => track('navbar_login_clicked', { source_page: pathname, source_section: 'navbar' })}
                                className="hidden h-9 shrink-0 items-center whitespace-nowrap rounded-full border border-border px-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-foreground transition-[color,border-color,transform] duration-200 hover:-translate-y-px hover:border-[#1366D6] hover:text-[#1366D6] active:scale-[0.98] dark:hover:border-[#6FB2FF] dark:hover:text-[#9BD0FF] lg:flex"
                            >
                                Log in
                            </a>
                            <a
                                href={HEADER_SIGNUP_URL}
                                onClick={trackHeaderSignup}
                                className="flex h-9 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full bg-[#1366D6] px-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-white shadow-[0_6px_16px_-8px_rgba(19,102,214,0.8)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#0F56B8] active:scale-[0.98]"
                            >
                                {HEADER_SIGNUP_LABEL}
                            </a>
                        </>
                    ) : (
                        <a
                            href={HEADER_SIGNUP_URL}
                            onClick={trackHeaderSignup}
                            className="flex shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full border border-[#1565D8] bg-[#1565D8] px-4 py-2 text-sm font-bold leading-none text-primary-foreground transition-all hover:bg-[#1255B8]"
                        >
                            {HEADER_SIGNUP_LABEL}
                        </a>
                    )}
                    <GitHubStarLink
                        className={cn(
                            'group shrink-0 items-center space-x-2 whitespace-nowrap rounded-full border border-border bg-muted/70 px-4 py-2 transition-all hover:bg-muted/90',
                            isEnterprise ? 'hidden 2xl:flex' : 'flex'
                        )}
                        onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}
                    />
                </div>

                <div className="flex items-center gap-2 lg:hidden">
                    <a
                        href={HEADER_SIGNUP_URL}
                        onClick={trackHeaderSignup}
                        className="hidden h-10 shrink-0 cursor-pointer items-center whitespace-nowrap rounded-full bg-[#1366D6] px-4 font-mono text-[11.5px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#0F56B8] sm:flex"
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
                        {menus.map((menu) => (
                            <React.Fragment key={menu.key}>
                                <button
                                    type="button"
                                    onClick={() => setMobileOpenMenu((prev) => (prev === menu.key ? null : menu.key))}
                                    className={buttonVariants({
                                        variant: 'ghost',
                                        className: 'justify-start rounded-full text-base font-medium text-foreground/85',
                                    })}
                                >
                                    <span className="inline-flex items-center gap-2">
                                        {menu.label}
                                        <ChevronDown className={cn('h-4 w-4 transition-transform', mobileOpenMenu === menu.key && 'rotate-180')} />
                                    </span>
                                </button>

                                {mobileOpenMenu === menu.key && (
                                    <div className="rounded-xl border border-border bg-muted/70 p-3">
                                        {menu.items.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                {...(item.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                                className="mb-1 block rounded-lg px-3 py-3 hover:bg-muted/70 last:mb-0"
                                                onClick={() => {
                                                    setOpen(false);
                                                    setMobileOpenMenu(null);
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
                            </React.Fragment>
                        ))}

                        {links.map((link) => (
                            <Link
                                key={link.name}
                                href={link.href}
                                {...(link.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: cn(
                                        'justify-start rounded-full text-base font-medium',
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
                        {isEnterprise ? (
                            <button
                                type="button"
                                onClick={() => {
                                    track('get_demo_clicked', { source_page: pathname, source_section: 'navbar_mobile' });
                                    setOpen(false);
                                    setDemoModalOpen(true);
                                }}
                                className="flex h-12 w-full items-center justify-center rounded-full border border-border px-4 text-center font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-foreground transition-colors hover:border-[#187CF4]"
                            >
                                Contact sales
                            </button>
                        ) : null}
                        <a
                            href="https://cloud.nitrostack.ai/auth/login"
                            onClick={() => {
                                track('navbar_login_clicked', { source_page: pathname, source_section: 'navbar_mobile' });
                                setOpen(false);
                            }}
                            className="flex h-12 w-full items-center justify-center rounded-full border border-border px-4 text-center font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-foreground transition-colors hover:border-[#187CF4]"
                        >
                            Log in
                        </a>
                        <a
                            href={HEADER_SIGNUP_URL}
                            onClick={() => {
                                trackHeaderSignup();
                                setOpen(false);
                            }}
                            className="flex h-12 w-full items-center justify-center rounded-full bg-[#1366D6] px-4 text-center font-mono text-[12px] font-medium uppercase tracking-[0.06em] text-white transition-colors hover:bg-[#0F56B8]"
                        >
                            {HEADER_SIGNUP_LABEL}
                        </a>
                        <GitHubStarLink
                            className="group flex h-12 w-full items-center justify-center space-x-2 rounded-full border border-border px-4 text-[15px] font-medium text-foreground transition-colors hover:border-[#187CF4]"
                            iconSize={18}
                            iconClassName="mr-0 text-foreground"
                            labelClassName="text-[15px] font-medium text-foreground"
                            countClassName="text-[15px] font-medium text-foreground"
                            onClick={() => {
                                track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' });
                                setOpen(false);
                            }}
                        />
                    </div>
                </div>
            </div>

            {/* Scroll reveal, card spotlight and brand cursor for every page (the nav is on all of them). */}
            <SiteInteractions />

            <GetDemoModal
                open={demoModalOpen}
                onOpenChange={setDemoModalOpen}
                sourcePage={pathname}
                sourceSection="navbar"
            />
        </header>
    );
}
