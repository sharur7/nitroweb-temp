export interface LandingHighlight {
  _id: string;
  title: string;
  description: string;
  image?: {
    asset?: unknown;
    alt?: string;
  };
  link: string;
  order?: number;
}

export function isExternalHighlightLink(link: string): boolean {
  return /^https?:\/\//i.test(link);
}
