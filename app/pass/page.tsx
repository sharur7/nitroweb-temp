import PassClient from '@/components/pass/PassClient';
import { buildLeaderboardFromTestimonials } from '@/components/pass/leaderboard-data';
import { client } from '@/sanity/lib/client';
import { transformTestimonials } from '@/sanity/lib/transforms';
import { testimonialsByPageQuery } from '@/sanity/queries';

export const revalidate = 60;

export default async function PassPage() {
  const sanityTestimonials = await client
    .fetch(testimonialsByPageQuery, { page: 'home' })
    .catch(() => []);
  const testimonials = transformTestimonials(sanityTestimonials);
  const leaderboard = buildLeaderboardFromTestimonials(testimonials);

  return <PassClient leaderboard={leaderboard} />;
}
