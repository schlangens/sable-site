import type { Image } from "sanity";

export type PostListItem = {
  _id: string;
  title: string;
  slug: string;
  excerpt?: string;
  publishedAt?: string;
  mainImage?: Image;
  author?: { name: string; role?: string };
  category?: string;
};

export type Post = PostListItem & {
  body?: unknown;
  author?: { name: string; role?: string; image?: Image };
};

export type CaseStudyListItem = {
  _id: string;
  title: string;
  slug: string;
  customer: string;
  industry?: string;
  summary?: string;
  logo?: Image;
  metric?: string;
  metricLabel?: string;
};

export type CaseStudy = CaseStudyListItem & {
  body?: unknown;
  results?: { value: string; label: string }[];
};
