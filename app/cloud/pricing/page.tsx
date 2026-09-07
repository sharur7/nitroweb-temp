import CloudPricingClient from './CloudPricingClient';
import { fetchModelPricing } from '@/lib/model-pricing';

export const revalidate = 1800;

export default async function CloudPricingPage() {
  const models = await fetchModelPricing();
  return <CloudPricingClient models={models} />;
}
