'use client';

import React from 'react';
import PageShell from '@/components/PageShell';
import Pricing from '@/components/ui/pricing-component';
import type { ModelPricingRow } from '@/lib/model-pricing';

export default function CloudPricingClient({ models }: { models: ModelPricingRow[] }) {
  return (
    <PageShell navVariant="enterprise" footerVariant="landing">
      <main className="relative isolate overflow-x-clip">
        <Pricing models={models} />
      </main>
    </PageShell>
  );
}
