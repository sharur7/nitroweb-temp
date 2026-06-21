/**
 * Brand presets for the Creator Pass flow.
 *
 * The same flow is offered under multiple skins:
 *  - `nitrostack` — default NitroStack Creator Pass at /pass
 *  - `moonpack`   — co-branded MoonPack at /moonpack, in partnership with
 *                   the "MCP To The Moon" community (mcptothemoon.com).
 */

export type PassBrandKey = 'nitrostack' | 'moonpack';

export interface PassPartner {
  /** Display name of the partner organisation. */
  name: string;
  /** Public site for the partner. */
  url: string;
  /** Logo URL, can be remote (Cloudinary, etc.). */
  logoUrl: string;
  /** Short pitch shown in the partnership banner. */
  tagline: string;
}

export interface PassBrand {
  key: PassBrandKey;
  /** Brand display name shown in topbar, badges, etc. */
  name: string;
  /** Logo source rendered in the topbar and pass card. */
  logoUrl: string;
  /** Subtitle printed on the creator card under the user's name. */
  cardSubtitle: string;
  /** Headline above the leaderboard hero. */
  heroTitle: string;
  /** Highlighted suffix appended after the headline. */
  heroHighlight: string;
  /** Sub-copy under the hero. */
  heroSubtitle: string;
  /** Primary claim CTA label. */
  ctaLabel: string;
  /** Partner shown in the partnership banner (if any). */
  partner?: PassPartner;
  /** External link the topbar logo points at. */
  siteUrl: string;
  /** Optional override for primary brand color (used by partnership accents). */
  accentColor: string;
}

const NITROSTACK_BRAND: PassBrand = {
  key: 'nitrostack',
  name: 'NitroStack',
  logoUrl: '/logo.png',
  cardSubtitle: 'NitroStack Creator',
  heroTitle: 'Build and Deploy MCPs under ',
  heroHighlight: '10 mins',
  heroSubtitle:
    'Claim your creator pass, pick an MCP idea, and join builders shipping on NitroStack.',
  ctaLabel: 'Claim your pass',
  siteUrl: 'https://nitrostack.ai',
  accentColor: '#05A3FD',
  partner: {
    name: 'MCP To The Moon',
    url: '/mcptothemoon',
    logoUrl:
      'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
    tagline: 'Exclusive partner — community moonpack now live',
  },
};

const MOONPACK_BRAND: PassBrand = {
  key: 'moonpack',
  name: 'MoonPack',
  logoUrl:
    'https://res.cloudinary.com/dbtfmldin/image/upload/v1781850552/mcp-to-the-moon_d8y1uj.png',
  cardSubtitle: 'MoonPack Creator · Powered by NitroStack',
  heroTitle: 'Push MCP ',
  heroHighlight: 'to the moon',
  heroSubtitle:
    'Your MoonPack unlocks the full NitroStack creator program — claim it, pick an MCP idea, and ship with the MCP To The Moon crew.',
  ctaLabel: 'Claim your MoonPack',
  siteUrl: 'https://mcptothemoon.com',
  accentColor: '#05A3FD',
  partner: {
    name: 'NitroStack',
    url: '/mcptothemoon',
    logoUrl: '/logo.png',
    tagline: 'Exclusive partner — full creator program in your hands',
  },
};

export const PASS_BRANDS: Record<PassBrandKey, PassBrand> = {
  nitrostack: NITROSTACK_BRAND,
  moonpack: MOONPACK_BRAND,
};

export function getPassBrand(key: PassBrandKey): PassBrand {
  return PASS_BRANDS[key];
}
