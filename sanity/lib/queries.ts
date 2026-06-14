import { groq } from "next-sanity";

/** Blog post list (newest first). */
export const postsQuery = groq`
  *[_type == "post" && defined(slug.current)] | order(publishedAt desc) {
    _id, title, "slug": slug.current, excerpt, publishedAt, mainImage,
    "author": author->{name, role},
    "category": category->title
  }
`;

export const postSlugsQuery = groq`*[_type == "post" && defined(slug.current)].slug.current`;

export const postBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, excerpt, publishedAt, mainImage, body,
    "author": author->{name, role, image},
    "category": category->title
  }
`;

/** Case study list. */
export const caseStudiesQuery = groq`
  *[_type == "caseStudy" && defined(slug.current)] | order(publishedAt desc) {
    _id, title, "slug": slug.current, customer, industry, summary, logo, metric, metricLabel
  }
`;

export const caseStudySlugsQuery = groq`*[_type == "caseStudy" && defined(slug.current)].slug.current`;

export const caseStudyBySlugQuery = groq`
  *[_type == "caseStudy" && slug.current == $slug][0]{
    _id, title, "slug": slug.current, customer, industry, summary, logo,
    metric, metricLabel, body, results
  }
`;
