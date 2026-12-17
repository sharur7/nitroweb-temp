'use client';

import React, { useState } from 'react';
import CreatorProgramTicker from '@/components/CreatorProgramTicker';
import Navbar, { type NavbarVariant } from '@/components/Navbar';
import Footer from '@/components/Footer';
import LandingFooter from '@/components/landing/LandingFooter';
import ContactModal from '@/components/ContactModal';
import SiteMotion from '@/components/landing/SiteMotion';

export default function PageShell({
  children,
  topTicker = false,
  navVariant = 'default',
  footerVariant = 'default',
}: {
  children: React.ReactNode;
  topTicker?: boolean;
  /** Landing page passes "enterprise"; every other page keeps the default nav. */
  navVariant?: NavbarVariant;
  /** Landing page passes "landing"; every other page keeps the default footer. */
  footerVariant?: 'default' | 'landing';
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
      {topTicker ? <CreatorProgramTicker /> : null}
      <Navbar
        onContactClick={() => setIsContactOpen(true)}
        withTopTicker={topTicker}
        variant={navVariant}
      />
      {navVariant === 'enterprise' ? <SiteMotion>{children}</SiteMotion> : children}
      {/* One footer across the site; footerVariant is kept for older callers. */}
      {footerVariant === 'landing' ? <LandingFooter /> : <Footer />}
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
