export const LEGAL_DOCS = {
  terms: {
    slug: 'terms-of-service',
    href: '/terms',
    title: 'Terms of Service',
    description:
      'NitroStack Terms of Service governing access to NitroStack Studio, NitroCloud, NitroChat, NitroStack Composer, and related services.',
  },
  privacy: {
    slug: 'privacy-policy',
    href: '/privacy',
    title: 'Privacy Policy',
    description:
      'How NitroStack collects, uses, discloses, and protects personal data across NitroStack Studio, NitroCloud, NitroChat, and related services.',
  },
  dpa: {
    slug: 'dpa',
    href: '/dpa',
    title: 'Data Processing Addendum',
    description:
      'NitroStack Data Processing Addendum covering processor obligations, subprocessors, security measures, and international transfers.',
  },
} as const;

export type LegalDocKey = keyof typeof LEGAL_DOCS;
