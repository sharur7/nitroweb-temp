import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery } from '@/sanity/queries';
import { transformTestimonials } from '@/sanity/lib/transforms';
import { fetchLatestRelease } from '@/lib/releases';
import StudioProductPage from '@/components/product/StudioProductPage';

export const revalidate = 60;

export default async function StudioPage() {
  const [sanityTestimonials, release] = await Promise.all([
    client.fetch(testimonialsByPageQuery, { page: 'studio' }).catch(() => []),
    fetchLatestRelease(),
  ]);

  const testimonials = transformTestimonials(sanityTestimonials);

  return <StudioProductPage testimonials={testimonials} release={release} />;
}
