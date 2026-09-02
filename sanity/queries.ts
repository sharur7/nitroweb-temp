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
  publishedAt,
  excerpt,
  mainImage,
  body,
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
  },
  seo
}`;

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)] {
  slug
}`;

export const relatedPostsQuery = groq`*[_type == "post" && slug.current != $slug && (count(tags[@._ref in $tagIds]) > 0 || count(categories[@._ref in $categoryIds]) > 0)] | order(publishedAt desc) [0...5] {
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
