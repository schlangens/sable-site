import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { Eyebrow } from "@/components/ui/eyebrow";
import { PortableText } from "@/components/portable-text";
import { CTA } from "@/components/sections/cta";
import { sanityFetch } from "@/sanity/lib/fetch";
import {
  caseStudyBySlugQuery,
  caseStudySlugsQuery,
} from "@/sanity/lib/queries";
import type { CaseStudy } from "@/sanity/lib/types";

export const revalidate = 60;

export async function generateStaticParams() {
  const slugs = await sanityFetch<string[]>(caseStudySlugsQuery, {}, []);
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = await sanityFetch<CaseStudy | null>(
    caseStudyBySlugQuery,
    { slug },
    null,
  );
  if (!cs) return { title: "Case study not found" };
  return { title: `${cs.customer} — case study`, description: cs.summary };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = await sanityFetch<CaseStudy | null>(
    caseStudyBySlugQuery,
    { slug },
    null,
  );
  if (!cs) notFound();

  return (
    <>
      <section className="border-b border-line py-16 lg:py-24">
        <Container className="max-w-3xl">
          <Link
            href="/customers"
            className="font-mono text-xs text-ink-dim transition-colors hover:text-ink"
          >
            ← All customers
          </Link>
          <div className="mt-6">
            <Eyebrow>{cs.industry ?? "Customer"}</Eyebrow>
          </div>
          <h1 className="mt-5 font-display text-[length:var(--text-h1)] font-extrabold leading-[var(--text-h1--line-height)] tracking-[-0.03em] text-ink">
            {cs.title}
          </h1>
          <p className="mt-5 text-lead text-ink-dim">{cs.summary}</p>

          {cs.results && cs.results.length > 0 && (
            <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-3">
              {cs.results.map((r) => (
                <div key={r.label} className="bg-surface p-5">
                  <div className="font-display text-3xl font-extrabold text-signal">
                    {r.value}
                  </div>
                  <div className="mt-1 text-xs text-ink-dim">{r.label}</div>
                </div>
              ))}
            </div>
          )}

          <div className="mt-4 text-[1.0625rem]">
            <PortableText value={cs.body} />
          </div>
        </Container>
      </section>

      <CTA page="customers" />
    </>
  );
}
