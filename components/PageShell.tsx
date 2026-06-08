'use client';

import React, { useState } from 'react';
import CreatorProgramTicker from '@/components/CreatorProgramTicker';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import ContactModal from '@/components/ContactModal';

export default function PageShell({
  children,
  topTicker = false,
}: {
  children: React.ReactNode;
  topTicker?: boolean;
}) {
  const [isContactOpen, setIsContactOpen] = useState(false);

  return (
    <div className="min-h-screen overflow-x-clip bg-background text-foreground selection:bg-signal-blue selection:text-primary-foreground">
      {topTicker ? <CreatorProgramTicker /> : null}
      <Navbar
        onContactClick={() => setIsContactOpen(true)}
        withTopTicker={topTicker}
      />
      {children}
      <Footer />
      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] z-50 bg-[url('https://grainy-gradients.vercel.app/noise.svg')]" />
    </div>
  );
}
