/** URL slug for an author: the Sanity slug if set, otherwise the full name, hyphenated. */
export function authorSlug(author: { name?: string; slug?: { current?: string } } | null | undefined): string {
  const fromSanity = author?.slug?.current?.trim();
  if (fromSanity) return fromSanity;
  return (author?.name || '')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

export function authorHref(author: { name?: string; slug?: { current?: string } } | null | undefined): string | null {
  const slug = authorSlug(author);
  return slug ? `/blog/author/${slug}` : null;
}
