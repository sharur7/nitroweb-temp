'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

interface NavigationItem {
    name: string;
    href: string;
}

interface AnnouncementBanner {
    text: string;
    linkText: string;
    linkHref: string;
}

interface CallToAction {
    text: string;
    href: string;
    variant: 'primary' | 'secondary';
}

interface HeroLandingProps {
    // Logo and branding
    logo?: {
        src: string
        alt: string
        companyName: string
    }

    // Navigation
    navigation?: NavigationItem[]
    loginText?: string
    loginHref?: string

    // Hero content
    title: string
    description: string
    announcementBanner?: AnnouncementBanner
    callToActions?: CallToAction[]

    // Styling options
    titleSize?: 'small' | 'medium' | 'large'
    gradientColors?: {
        from: string
        to: string
    }

    // Additional customization
    className?: string
}

const defaultProps: Partial<HeroLandingProps> = {
    logo: {
        src: "/logo.svg", // Placeholder, will rely on props
        alt: "NitroStudio",
        companyName: "NitroStudio"
    },
    navigation: [
        { name: 'Features', href: '#features' },
        { name: 'Workflow', href: '#workflow' },
        { name: 'Docs', href: 'https://docs.nitrostack.ai' },
        { name: 'Deployment', href: '#deployment' },
    ],
    loginText: "Log in",
    loginHref: "#",
    titleSize: "large",
    gradientColors: {
        from: "#187CF4", // signalBlue
        to: "#7B61FF"    // vividProton
    },
    callToActions: [
        { text: "Launch Studio", href: "#", variant: "primary" },
        { text: "Documentation", href: "#", variant: "secondary" }
    ]
}

export function HeroLanding(props: HeroLandingProps) {
    const {
        logo,
        navigation,
        loginText,
        loginHref,
        title,
        description,
        announcementBanner,
        callToActions,
        titleSize,
        gradientColors,
        className
    } = { ...defaultProps, ...props }

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const getTitleSizeClasses = () => {
        switch (titleSize) {
            case 'small':
                return 'text-4xl md:text-5xl lg:text-6xl'
            case 'medium':
                return 'text-5xl md:text-7xl lg:text-8xl'
            case 'large':
            default:
                return 'text-5xl md:text-8xl lg:text-9xl'
        }
    }

    const renderCallToAction = (cta: CallToAction, index: number) => {
        if (cta.variant === 'primary') {
            return (
                <a
                    key={index}
                    href={cta.href}
                    className="rounded-xl bg-signal-blue px-8 py-4 text-base font-bold text-foreground shadow-xl shadow-signal-blue/20 hover:scale-105 transition-all"
                >
                    {cta.text}
                </a>
            )
        } else {
            return (
                <a
                    key={index}
                    href={cta.href}
                    className="text-base font-bold text-foreground/50 hover:text-foreground transition-colors flex items-center"
                >
                    {cta.text} <span aria-hidden="true" className="ml-2">→</span>
                </a>
            )
        }
    }

    return (
        <div className={cn("min-h-screen w-full relative bg-background overflow-hidden flex flex-col", className)}>
            {/* Top gradient background */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80"
            >
                <div
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        background: `linear-gradient(to top right, ${gradientColors?.from}, ${gradientColors?.to})`
                    }}
                    className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 rotate-[30deg] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"
                />
            </div>

            <header className="absolute inset-x-0 top-0 z-50">
                <nav aria-label="Global" className="flex items-center justify-between p-6 lg:px-12">
                    <div className="flex lg:flex-1">
                        <a href="/" className="flex items-center gap-2">
                            <span className="text-xl font-bold font-heading text-foreground">NitroStudio</span>
                        </a>
                    </div>
                    <div className="flex lg:hidden">
                        <button
                            type="button"
                            onClick={() => setMobileMenuOpen(true)}
                            className="inline-flex items-center justify-center rounded-md p-2.5 text-foreground/70 hover:text-foreground transition-colors"
                        >
                            <span className="sr-only">Open main menu</span>
                            <Menu aria-hidden="true" className="size-6" />
                        </button>
                    </div>
                    {navigation && navigation.length > 0 && (
                        <div className="hidden lg:flex lg:gap-x-12">
                            {navigation.map((item) => (
                                <a key={item.name} href={item.href} className="text-sm font-bold uppercase tracking-widest text-foreground/50 hover:text-foreground transition-colors">
                                    {item.name}
                                </a>
                            ))}
                        </div>
                    )}
                    {loginText && loginHref && (
                        <div className="hidden lg:flex lg:flex-1 lg:justify-end">
                            <a href={loginHref} className="text-sm font-bold uppercase tracking-widest text-foreground hover:text-signal-blue transition-colors">
                                {loginText} <span aria-hidden="true">&rarr;</span>
                            </a>
                        </div>
                    )}
                </nav>
                <Dialog open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
                    <DialogContent className="sm:max-w-sm bg-background border-border p-10">
                        <div className="flex items-center justify-between mb-8">
                            <span className="text-xl font-bold font-heading text-foreground">NitroStudio</span>
                        </div>
                        <div className="flex flex-col gap-y-6">
                            {navigation && navigation.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    className="text-lg font-bold text-foreground/50 hover:text-foreground"
                                >
                                    {item.name}
                                </a>
                            ))}
                            <div className="pt-6 border-t border-border">
                                <a
                                    href={loginHref}
                                    className="text-lg font-bold text-foreground"
                                >
                                    {loginText}
                                </a>
                            </div>
                        </div>
                    </DialogContent>
                </Dialog>
            </header>

            <div className="relative isolate px-6 flex-1 flex flex-col justify-center items-center">
                <div className="mx-auto max-w-7xl text-center">
                    {/* Announcement banner */}
                    {announcementBanner && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mb-8 flex justify-center"
                        >
                            <div className="relative rounded-full px-4 py-1.5 text-sm font-medium text-foreground/50 ring-1 ring-white/10 hover:ring-white/20 transition-all bg-muted/70 backdrop-blur-sm">
                                {announcementBanner.text}{' '}
                                <a href={announcementBanner.linkHref} className="font-bold text-signal-blue hover:text-sky-blue ml-2">
                                    <span aria-hidden="true" className="absolute inset-0" />
                                    {announcementBanner.linkText} <span aria-hidden="true">&rarr;</span>
                                </a>
                            </div>
                        </motion.div>
                    )}

                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className={cn(getTitleSizeClasses(), "font-bold tracking-tighter text-foreground font-heading leading-[0.9] mb-8")}
                    >
                        {title}
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="mt-8 text-xl sm:text-2xl font-medium text-foreground/50 max-w-3xl mx-auto font-body leading-relaxed"
                    >
                        {description}
                    </motion.p>

                    {/* Call to action buttons */}
                    {callToActions && callToActions.length > 0 && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-6"
                        >
                            {callToActions.map((cta, index) => renderCallToAction(cta, index))}
                        </motion.div>
                    )}
                </div>
            </div>

            {/* Background Bottom Gradient fallback */}
            <div
                aria-hidden="true"
                className="absolute inset-x-0 top-[calc(100%-13rem)] -z-10 transform-gpu overflow-hidden blur-3xl sm:top-[calc(100%-30rem)]"
            >
                <div
                    style={{
                        clipPath:
                            'polygon(74.1% 44.1%, 100% 61.6%, 97.5% 26.9%, 85.5% 0.1%, 80.7% 2%, 72.5% 32.5%, 60.2% 62.4%, 52.4% 68.1%, 47.5% 58.3%, 45.2% 34.5%, 27.5% 76.7%, 0.1% 64.9%, 17.9% 100%, 27.6% 76.8%, 76.1% 97.7%, 74.1% 44.1%)',
                        background: `linear-gradient(to top right, ${gradientColors?.from}, ${gradientColors?.to})`
                    }}
                    className="relative left-[calc(50%+3rem)] aspect-[1155/678] w-[36.125rem] max-w-none -translate-x-1/2 opacity-10 sm:left-[calc(50%+36rem)] sm:w-[72.1875rem]"
                />
            </div>
        </div>
    )
}
