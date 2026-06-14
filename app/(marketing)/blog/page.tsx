import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { CTA } from "@/components/sections/cta";
import { sanityFetch } from "@/sanity/lib/fetch";
import { postsQuery } from "@/sanity/lib/queries";
import { urlFor } from "@/sanity/lib/image";
import type { PostListItem } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering notes on evals, tracing, and reliable AI agents.",
};

export const revalidate = 60;

function fmt(d?: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default async function BlogPage() {
  const posts = await sanityFetch<PostListItem[]>(postsQuery, {}, []);

  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Notes from the reliability layer."
        lead="Engineering deep-dives on evals, tracing, guardrails, and shipping AI agents you can trust."
      />

      <Section>
        {posts.length === 0 ? (
          <EmptyState />
        ) : (
          <RevealGroup className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => {
              const img = p.mainImage
                ? urlFor(p.mainImage)?.width(800).height(450).fit("crop").auto("format").url()
                : null;
              return (
                <Reveal as="div" key={p._id}>
                  <Link
                    href={`/blog/${p.slug}`}
                    className="card group flex h-full flex-col overflow-hidden transition-colors hover:border-line-strong"
                  >
                    <div className="relative aspect-[16/9] overflow-hidden bg-surface-2">
                      {img ? (
                        <Image
                          src={img}
                          alt={p.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <div className="bg-grid absolute inset-0 opacity-30" />
                      )}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">
                        {p.category && <span className="text-signal">{p.category}</span>}
                        <span>{fmt(p.publishedAt)}</span>
                      </div>
                      <h2 className="mt-3 text-h3 font-bold leading-snug text-ink">
                        {p.title}
                      </h2>
                      {p.excerpt && (
                        <p className="mt-2 line-clamp-3 text-sm text-ink-dim">
                          {p.excerpt}
                        </p>
                      )}
                      {p.author && (
                        <p className="mt-auto pt-5 font-mono text-xs text-ink-faint">
                          {p.author.name}
                        </p>
                      )}
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </RevealGroup>
        )}
      </Section>

      <CTA page="blog" />
    </>
  );
}

function EmptyState() {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-20 text-center">
      <div aria-hidden className="mb-5 h-px w-10 bg-signal" />
      <h2 className="font-display text-xl font-bold text-ink">No posts yet</h2>
      <p className="mt-2 max-w-sm text-sm text-ink-dim">
        Posts are managed in Sanity. Connect a project and publish from{" "}
        <Link href="/studio" className="text-signal underline">
          /studio
        </Link>{" "}
        to see them here.
      </p>
    </div>
  );
}
