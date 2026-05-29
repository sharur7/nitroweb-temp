import React from 'react';
import CreatorPassClient from './CreatorPassClient';
import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery } from '@/sanity/queries';
import { transformTestimonials } from '@/sanity/lib/transforms';

export const revalidate = 60;

export default async function CreatorPassPage() {
  const sanityTestimonials = await client
    .fetch(testimonialsByPageQuery, { page: 'home' })
    .catch(() => []);
  const testimonials = transformTestimonials(sanityTestimonials);

  return <CreatorPassClient testimonials={testimonials} />;
}
