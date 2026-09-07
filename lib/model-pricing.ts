/**
 * Live per-million-token rates for the /cloud/pricing table.
 *
 * Source: public gateway GET /v1/models/openrouter/studio — already filtered
 * by that gateway's OPENROUTER_MODEL_ALLOWLIST (same payload NitroStudio and
 * NitroCloud render). This file does not copy the allowlist; changing it on
 * the running GATEWAY_URL host updates the table on the next ISR refresh.
 * Rows with no non-zero rates are omitted (e.g. the injected Haiku alias).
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

type GatewayStudioModel = {
  id?: string;
  name?: string;
  provider?: string;
  pricing?: Partial<ModelPricing> | null;
};

function hasDisplayPricing(p?: Partial<ModelPricing> | null): p is ModelPricing {
  if (!p) return false;
  return (
    (p.inputPerM ?? 0) > 0 ||
    (p.outputPerM ?? 0) > 0 ||
    (p.cacheReadPerM ?? 0) > 0 ||
    (p.cacheWritePerM ?? 0) > 0
  );
}

export async function fetchModelPricing(): Promise<ModelPricingRow[]> {
  const base = (process.env.GATEWAY_URL ?? DEFAULT_GATEWAY_URL).replace(/\/$/, '');
  try {
    const res = await fetch(`${base}/v1/models/openrouter/studio`, {
      headers: { Accept: 'application/json' },
      next: { revalidate: REVALIDATE_SECONDS },
    });
    if (!res.ok) return [];
    const data = (await res.json()) as { models?: GatewayStudioModel[] };
    if (!Array.isArray(data.models)) return [];

    const seen = new Set<string>();
    const rows: ModelPricingRow[] = [];
    for (const m of data.models) {
      if (!m?.id || seen.has(m.id) || !hasDisplayPricing(m.pricing)) continue;
      seen.add(m.id);
      rows.push({
        id: m.id,
        name: m.name || m.id,
        provider: m.provider || '',
        pricing: {
          inputPerM: m.pricing.inputPerM || 0,
          outputPerM: m.pricing.outputPerM || 0,
          cacheReadPerM: m.pricing.cacheReadPerM || 0,
          cacheWritePerM: m.pricing.cacheWritePerM || 0,
        },
      });
    }
    return rows;
  } catch {
    return [];
  }
}
