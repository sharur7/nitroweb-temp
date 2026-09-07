/**
 * Live per-million-token rates for the /cloud/pricing table.
 *
 * Source: public gateway GET /v1/marketing/pricing — one row per exact
 * OPENROUTER_MODEL_ALLOWLIST entry (no -lite / -pro / :batch expansion).
 * Cached 30 min (`revalidate: 1800`); do not shorten.
 */

const REVALIDATE_SECONDS = 1800;
const DEFAULT_GATEWAY_URL = 'https://gateway.nitrostack.ai';

export type ModelPricing = {
  inputPerM: number;
  outputPerM: number;
  cacheReadPerM: number;
  cacheWritePerM: number;
};

export type ModelPricingRow = {
  id: string;
  name: string;
  provider: string;
  pricing: ModelPricing;
};

type GatewayPricingModel = {
  id?: string;
  name?: string;
  provider?: string;
  pricing?: Partial<ModelPricing> | null;
};

function pricingOf(p?: Partial<ModelPricing> | null): ModelPricing {
  return {
    inputPerM: p?.inputPerM || 0,
    outputPerM: p?.outputPerM || 0,
    cacheReadPerM: p?.cacheReadPerM || 0,
    cacheWritePerM: p?.cacheWritePerM || 0,
  };
}

export async function fetchModelPricing(): Promise<ModelPricingRow[]> {
  const base = (process.env.GATEWAY_URL ?? DEFAULT_GATEWAY_URL).replace(/\/$/, '');
  try {
    const res = await fetch(`${base}/v1/marketing/pricing`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { models?: GatewayPricingModel[] };
    if (!Array.isArray(data.models)) return [];
    return data.models.flatMap((m) => {
      if (!m?.id) return [];
      return [
        {
          id: m.id,
          name: m.name || m.id,
          provider: m.provider || '',
          pricing: pricingOf(m.pricing),
        },
      ];
    });
  } catch {
    return [];
  }
}
