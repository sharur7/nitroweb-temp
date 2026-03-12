import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery, clientLogosQuery } from '@/sanity/queries';
import { transformTestimonials, transformLogos } from '@/sanity/lib/transforms';
import CloudPageContent from './CloudPageContent';

export const revalidate = 60;

export default async function CloudPage() {
    const [sanityTestimonials, sanityLogos] = await Promise.all([
        client.fetch(testimonialsByPageQuery, { page: 'cloud' }).catch(() => []),
        client.fetch(clientLogosQuery).catch(() => []),
    ]);

    const testimonials = transformTestimonials(sanityTestimonials);
    const logos = transformLogos(sanityLogos);

    return <CloudPageContent testimonials={testimonials} logos={logos} />;
}
