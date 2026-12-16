import { client } from '@/sanity/lib/client';
import { testimonialsByPageQuery, clientLogosQuery } from '@/sanity/queries';
import { transformTestimonials, transformLogos } from '@/sanity/lib/transforms';
import CloudProductPage from '@/components/product/CloudProductPage';

export const revalidate = 60;

export default async function CloudPage() {
    const [sanityTestimonials, sanityLogos] = await Promise.all([
        client.fetch(testimonialsByPageQuery, { page: 'cloud' }).catch(() => []),
        client.fetch(clientLogosQuery).catch(() => []),
    ]);

    const testimonials = transformTestimonials(sanityTestimonials);
    const logos = transformLogos(sanityLogos);

    return <CloudProductPage logos={logos} testimonials={testimonials} />;
}
