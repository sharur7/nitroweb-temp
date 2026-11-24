import { groq } from "next-sanity";

export const postsQuery = groq`*[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage,
  tags[]->{
    _id,
    title,
    slug
  },
  rating,
  author->{
    name,
    image,
    slug
  },
  categories[]->{
    title,
    slug
  }
}`;

export const postQuery = groq`*[_type == "post" && slug.current == $slug][0] {
  _id,
  title,
  slug,
  "publishedAt": coalesce(publishedAt, _createdAt),
  _updatedAt,
  excerpt,
  tldr,
  faqs[]{_key, question, answer},
  faqText,
  mainImage,
  body,
  tags[]->{
    _id,
    title,
    slug
  },
  rating,
  author->{
    _id,
    name,
    image,
    slug,
    bio
  },
  coAuthors[]->{
    _id,
    name,
    image,
    slug,
    bio
  },
  categories[]->{
    _id,
    title,
    slug
  },
  seo
}`;

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)] {
  slug
}`;

export const relatedPostsQuery = groq`*[_type == "post" && slug.current != $slug && (count(tags[@._ref in $tagIds]) > 0 || count(categories[@._ref in $categoryIds]) > 0)] | order(coalesce(publishedAt, _createdAt) desc) [0...5] {
  _id,
  title,
  slug,
  "publishedAt": coalesce(publishedAt, _createdAt),
  excerpt,
  mainImage,
  tags[]->{
    _id,
    title,
    slug
  },
  author->{
    name,
    image
  },
  categories[]->{
    title,
    slug,
    _id
  }
}`;

export const allTagsQuery = groq`*[_type == "tag"] | order(title asc) {
  _id,
  title,
  slug,
  description
}`;

export const testimonialsByPageQuery = groq`*[_type == "developerTestimonial" && $page in pages] | order(order asc) {
  _id,
  authorName,
  authorHandle,
  authorAvatar,
  text,
  link,
  pages,
  order
}`;

export const allTestimonialsQuery = groq`*[_type == "developerTestimonial"] | order(order asc) {
  _id,
  authorName,
  authorHandle,
  authorAvatar,
  text,
  link,
  pages,
  order
}`;

export const clientLogosQuery = groq`*[_type == "clientLogo"] | order(order asc) {
  _id,
  name,
  logo,
  logoUrl,
  order
}`;

const storyPreviewFields = `
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage,
  mainVideoLink,
  tags[]->{
    _id,
    title,
    slug
  },
  rating,
  author->{
    name,
    image,
    slug
  },
  categories[]->{
    title,
    slug
  }
`;

const storyArticleFields = `
  _id,
  title,
  slug,
  publishedAt,
  excerpt,
  mainImage,
  mainVideoLink,
  body,
  seo,
  _updatedAt,
  tags[]->{
    _id,
    title,
    slug
  },
  rating,
  author->{
    name,
    image,
    slug,
    bio
  },
  categories[]->{
    _id,
    title,
    slug
  }
`;

export const useCasesPreviewQuery = groq`*[_type == "useCase" && defined(slug.current)] | order(publishedAt desc) [0...3] {
  ${storyPreviewFields}
}`;

export const useCasesQuery = groq`*[_type == "useCase" && defined(slug.current)] | order(publishedAt desc) {
  ${storyPreviewFields}
}`;

export const useCaseQuery = groq`*[_type == "useCase" && slug.current == $slug][0] {
  ${storyArticleFields}
}`;

export const useCaseSlugsQuery = groq`*[_type == "useCase" && defined(slug.current)] {
  slug
}`;

export const relatedUseCasesQuery = groq`*[_type == "useCase" && slug.current != $slug && (count(tags[@._ref in $tagIds]) > 0 || count(categories[@._ref in $categoryIds]) > 0)] | order(publishedAt desc) [0...5] {
  ${storyPreviewFields}
}`;

export const caseStudiesPreviewQuery = groq`*[_type == "clientCaseStudy" && defined(slug.current)] | order(publishedAt desc) [0...3] {
  ${storyPreviewFields}
}`;

export const caseStudiesQuery = groq`*[_type == "clientCaseStudy" && defined(slug.current)] | order(publishedAt desc) {
  ${storyPreviewFields}
}`;

export const caseStudyQuery = groq`*[_type == "clientCaseStudy" && slug.current == $slug][0] {
  ${storyArticleFields}
}`;

export const caseStudySlugsQuery = groq`*[_type == "clientCaseStudy" && defined(slug.current)] {
  slug
}`;

export const relatedCaseStudiesQuery = groq`*[_type == "clientCaseStudy" && slug.current != $slug && (count(tags[@._ref in $tagIds]) > 0 || count(categories[@._ref in $categoryIds]) > 0)] | order(publishedAt desc) [0...5] {
  ${storyPreviewFields}
}`;

const eventPreviewFields = `
  _id,
  title,
  slug,
  excerpt,
  mainImage,
  eventType,
  venue,
  venueUrl,
  startDate,
  endDate,
  publishedAt,
  categories[]->{
    title,
    slug
  },
  tags[]->{
    _id,
    title,
    slug
  }
`;

export const eventsQuery = groq`*[_type == "event" && defined(slug.current)] | order(startDate asc) {
  ${eventPreviewFields}
}`;

export const eventQuery = groq`*[_type == "event" && slug.current == $slug][0] {
  ${eventPreviewFields},
  body,
  seo,
  _updatedAt,
  author->{
    name,
    image,
    slug,
    bio
  },
  categories[]->{
    _id,
    title,
    slug
  }
}`;

export const eventSlugsQuery = groq`*[_type == "event" && defined(slug.current)] {
  slug
}`;

export const landingPageHighlightsQuery = groq`*[_type == "landingPageHighlight"] | order(order asc) {
  _id,
  title,
  description,
  image,
  link,
  order
}`;

// Published blog posts for /sitemap.xml (drafts excluded), with real
// modification dates so crawlers re-fetch edited posts.
export const postSitemapQuery = groq`*[_type == "post" && defined(slug.current) && !(_id in path("drafts.**"))] | order(publishedAt desc) {
  "slug": slug.current,
  _updatedAt,
  publishedAt
}`;

// ---------- Author pages ----------

const authorFields = `
  _id,
  name,
  slug,
  image,
  role,
  bio,
  social{ x, linkedin, github, website }
`;

/** All authors (few of them), matched to a URL slug in code so that authors
 *  without a Sanity slug still get a page via their hyphenated name. */
export const allAuthorsQuery = groq`*[_type == "author" && defined(name)] | order(name asc) {${authorFields}}`;

export const postsByAuthorQuery = groq`*[_type == "post" && defined(slug.current) && (author._ref == $authorId || $authorId in coAuthors[]._ref)] | order(coalesce(publishedAt, _createdAt) desc) {
  _id,
  title,
  slug,
  "publishedAt": coalesce(publishedAt, _createdAt),
  excerpt,
  mainImage,
  categories[]->{ _id, title, slug }
}`;
