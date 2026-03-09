import { urlFor } from './client';

export function transformTestimonials(sanityTestimonials: any[]) {
  if (!sanityTestimonials || sanityTestimonials.length === 0) return [];

  return sanityTestimonials.map((t) => ({
    author: {
      name: t.authorName || '',
      handle: t.authorHandle || '',
      avatar: t.authorAvatar
        ? urlFor(t.authorAvatar).width(150).height(150).url()
        : '',
    },
    text: t.text || '',
    href: t.link || undefined,
  }));
}

export function transformLogos(sanityLogos: any[]) {
  if (!sanityLogos || sanityLogos.length === 0) return [];

  return sanityLogos.map((l) => ({
    src: l.logoUrl || (l.logo ? urlFor(l.logo).url() : ''),
    alt: l.name || '',
  }));
}
