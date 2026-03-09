import React from 'react';
import PageShell from '@/components/PageShell';
import Hero from '@/components/Hero';
import LogoChain from '@/components/LogoChain';
import Products from '@/components/Products';
import Features from '@/components/Features';
import UseCases from '@/components/UseCases';
import Testimonials from '@/components/Testimonials';
import Community from '@/components/Community';
import FinalCTA from '@/components/FinalCTA';
import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery, clientLogosQuery } from '@/sanity/queries';
import { transformTestimonials, transformLogos } from '@/sanity/lib/transforms';

export const revalidate = 60;

export default async function Home() {
  const [sanityTestimonials, sanityLogos] = await Promise.all([
    client.fetch(testimonialsByPageQuery, { page: 'home' }).catch(() => []),
    client.fetch(clientLogosQuery).catch(() => []),
  ]);

  const testimonials = transformTestimonials(sanityTestimonials);
  const logos = transformLogos(sanityLogos);

  return (
    <PageShell>
      <main>
        <Hero />
        <LogoChain logos={logos} />
        <Products />
        <Features />
        <UseCases />
        <Community />
        <Testimonials testimonials={testimonials} />
        <FinalCTA />
      </main>
    </PageShell>
  );
}
