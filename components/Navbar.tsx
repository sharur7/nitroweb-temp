'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { Box, ChevronDown, Cloud, Github, MessageSquare, Wrench } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button, buttonVariants } from '@/components/ui/button';
import { MenuToggleIcon } from '@/components/ui/menu-toggle-icon';
import { ProductMegaDropdown } from '@/components/ui/product-mega-dropdown';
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
    const hoverTimeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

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
                        <span className="text-xl font-bold tracking-tight text-foreground group-hover:text-signal-blue transition-colors">NitroStack</span>
                    </Link>
                </div>

                {/* Desktop Nav + CTA (center aligned) */}
                <div className="hidden md:flex flex-1 items-center justify-center">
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
                                onClick={() => setProductOpen((prev) => !prev)}
                                className={buttonVariants({
                                    variant: 'ghost',
                                    className: cn('text-sm font-bold px-4 text-foreground/90 hover:text-foreground'),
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

                <div className="hidden md:flex w-[220px] items-center justify-end gap-2">
                    <Link
                        href="https://wekan.nitrostack.ai/?contact_us=true"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Book a call — WeKan x NitroStack"
                        className={cn(
                            buttonVariants({
                                variant: 'outline',
                                className: 'gap-2 text-sm font-bold h-10 pl-2 pr-5 rounded-full bg-[#187CF4] border-[#187CF4] text-primary-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-primary-foreground',
                            })
                        )}
                    >
                        <span className="flex items-center">
                            <span className="relative flex items-center justify-center w-6 h-6 rounded-full bg-white ring-2 ring-[#187CF4] overflow-hidden">
                                <Image src="/wekan-logo.png" alt="WeKan" width={16} height={16} className="object-contain" />
                            </span>
                            <span className="relative -ml-2 flex items-center justify-center w-6 h-6 rounded-full bg-white ring-2 ring-[#187CF4] overflow-hidden">
                                <Image src="/logo.png" alt="NitroStack" width={16} height={16} className="object-contain" />
                            </span>
                        </span>
                        Book a call
                    </Link>
                    <Link
                        href="https://github.com/nitrocloudofficial/nitrostack"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center space-x-2 bg-muted/70 hover:bg-muted/90 border border-border rounded-full px-4 py-2 transition-all group"
                        onClick={() => track('activation_github_clicked', { source_page: window.location.pathname, source_section: 'navbar' })}
                    >
                        <Github size={16} className="text-foreground/80 group-hover:text-foreground" />
                        <span className="text-sm font-bold text-foreground/80 group-hover:text-foreground">GitHub</span>
                    </Link>
                </div>

                <div className="flex items-center gap-2 md:hidden">
                    <Button size="icon" variant="outline" onClick={() => setOpen(!open)} className="size-10 rounded-full">
                    <MenuToggleIcon open={open} className="size-6" duration={300} />
                </Button>
                </div>
            </nav>

            {/* Mobile Menu */}
            <div
                className={cn(
                    'bg-background/95 fixed top-16 left-0 right-0 z-50 h-[calc(100dvh-4rem)] flex-col overflow-y-auto border-y md:hidden',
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
                        <Button
                            asChild
                            variant="outline"
                            className="w-full gap-3 text-lg font-bold py-6 rounded-full bg-[#187CF4] border-[#187CF4] text-primary-foreground hover:bg-[#187CF4] hover:border-[#187CF4] hover:text-primary-foreground"
                        >
                            <Link
                                href="https://wekan.nitrostack.ai/?contact_us=true"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Book a call — WeKan x NitroStack"
                                onClick={() => setOpen(false)}
                            >
                                <span className="flex items-center">
                                    <span className="relative flex items-center justify-center w-7 h-7 rounded-full bg-white ring-2 ring-[#187CF4] overflow-hidden">
                                        <Image src="/wekan-logo.png" alt="WeKan" width={18} height={18} className="object-contain" />
                                    </span>
                                    <span className="relative -ml-2 flex items-center justify-center w-7 h-7 rounded-full bg-white ring-2 ring-[#187CF4] overflow-hidden">
                                        <Image src="/logo.png" alt="NitroStack" width={18} height={18} className="object-contain" />
                                    </span>
                                </span>
                                Book a call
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
