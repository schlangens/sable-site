import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PortableText } from "@/components/portable-text";
import { ShareButton } from "@/components/site/share-button";
import { CTA } from "@/components/sections/cta";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  postBySlugQuery,
  postSlugsQuery,
} from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { Post } from "@/sanity/lib/types";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>(postSlugsQuery, {}, []);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await sanityFetch<Post | null>(postBySlugQuery, { slug }, null);
  if (!post) return { title: "Post not found" };
  return { title: post.title, description: post.excerpt };
}

function fmt(d?: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await sanityFetch<Post | null>(postBySlugQuery, { slug }, null);
  if (!post) notFound();

  const hero = post.mainImage
    ? urlFor(post.mainImage)?.width(1600).height(840).fit("crop").auto("format").url()
    : null;

  return (
    <>
      <article className="border-b border-line py-16 lg:py-24">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="font-mono text-xs text-ink-dim transition-colors hover:text-ink"
          >
            ← All posts
          </Link>
          <div className="mt-6">
            <Eyebrow>{post.category ?? "Article"}</Eyebrow>
          </div>
          <h1 className="mt-5 font-display text-[length:var(--text-h1)] font-extrabold leading-[var(--text-h1--line-height)] tracking-[-0.03em] text-ink">
            {post.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
            <p className="font-mono text-sm text-ink-dim">
              {post.author?.name}
              {post.author?.role && (
                <span className="text-ink-faint"> · {post.author.role}</span>
              )}
              <span className="text-ink-faint"> · {fmt(post.publishedAt)}</span>
            </p>
            <ShareButton slug={post.slug} />
          </div>

          {hero && (
            <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-lg border border-line">
              <Image
                src={hero}
                alt={post.title}
                fill
                priority
                sizes="(max-width: 768px) 100vw, 768px"
                className="object-cover"
              />
            </div>
          )}

          <div className="mt-4 text-[1.0625rem]">
            <PortableText value={post.body} />
          </div>
        </Container>
      </article>

      <CTA page="blog" />
    </>
  );
}
