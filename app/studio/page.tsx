import { fetchLatestRelease } from '@/lib/releases';
import StudioProductPage from '@/components/product/StudioProductPage';

export const revalidate = 60;

export default async function StudioPage() {
  const release = await fetchLatestRelease();
  return <StudioProductPage release={release} />;
}
