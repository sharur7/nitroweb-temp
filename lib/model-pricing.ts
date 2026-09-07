/**
 * Live per-million-token rates for the /cloud/pricing table.
 *
 * Source: public gateway GET /v1/models/openrouter/studio. That handler
 * allowlists with family prefixes, so the picker catalog also includes
 * -lite / -pro / :batch variants. This table keeps only the canonical
 * allowlist ids (not a prefix of another returned id). Empty rates still
 * show as "–" so injected aliases like Haiku stay visible.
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

function stripAlias(id: string): string {
  return id.startsWith('~') ? id.slice(1) : id;
}

function pricingOf(p?: Partial<ModelPricing> | null): ModelPricing {
  return {
    inputPerM: p?.inputPerM || 0,
    outputPerM: p?.outputPerM || 0,
    cacheReadPerM: p?.cacheReadPerM || 0,
    cacheWritePerM: p?.cacheWritePerM || 0,
  };
}

/** True when `id` is an allowlist prefix expansion of `canonical` (`-lite`, `-pro`, `:batch`). */
function isPrefixVariant(id: string, canonical: string): boolean {
  const a = stripAlias(id);
  const b = stripAlias(canonical);
  if (a === b || !a.startsWith(b)) return false;
  const next = a[b.length];
  return next === '-' || next === ':';
}

function hasRates(p: ModelPricing): boolean {
  return p.inputPerM > 0 || p.outputPerM > 0 || p.cacheReadPerM > 0 || p.cacheWritePerM > 0;
}

function toRow(m: GatewayStudioModel): ModelPricingRow | null {
  if (!m?.id) return null;
  return {
    id: m.id,
    name: m.name || m.id,
    provider: m.provider || '',
    pricing: pricingOf(m.pricing),
  };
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

    const mapped = data.models.map(toRow).filter((r): r is ModelPricingRow => r !== null);
    const byAlias = new Map<string, ModelPricingRow>();
    for (const row of mapped) {
      const key = stripAlias(row.id);
      const prev = byAlias.get(key);
      if (!prev || (hasRates(row.pricing) && !hasRates(prev.pricing))) {
        byAlias.set(key, row);
      }
    }
    const unique = [...byAlias.values()];
    return unique.filter(
      (row) => !unique.some((other) => other.id !== row.id && isPrefixVariant(row.id, other.id)),
    );
  } catch {
    return [];
  }
}
