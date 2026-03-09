import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery } from '@/sanity/queries';
import { transformTestimonials } from '@/sanity/lib/transforms';
import StudioPageContent from './StudioPageContent';

export const revalidate = 60;

export default async function StudioPage() {
  const sanityTestimonials = await client
    .fetch(testimonialsByPageQuery, { page: 'studio' })
    .catch(() => []);

  const testimonials = transformTestimonials(sanityTestimonials);

  return <StudioPageContent testimonials={testimonials} />;
}
