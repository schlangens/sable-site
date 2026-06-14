import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/sections/page-hero";
import { Section } from "@/components/ui/section";
import { Reveal, RevealGroup } from "@/components/motion/reveal";
import { CTA } from "@/components/sections/cta";
import { sanityFetch } from "@/sanity/lib/fetch";
import { caseStudiesQuery } from "@/sanity/lib/queries";
import type { CaseStudyListItem } from "@/sanity/lib/types";

export const metadata: Metadata = {
  title: "Customers",
  description: "How teams ship reliable AI agents with Sable.",
};

export const revalidate = 60;

export default async function CustomersPage() {
  const studies = await sanityFetch<CaseStudyListItem[]>(caseStudiesQuery, {}, []);

  return (
    <>
      <PageHero
        eyebrow="Customers"
        title="Teams shipping agents they can stand behind."
        lead="From seed-stage startups to platform teams at scale — how engineering orgs use Sable to catch regressions before their users do."
      />

      <Section>
        {studies.length === 0 ? (
          <EmptyState />
        ) : (
          <RevealGroup className="grid gap-6 md:grid-cols-2">
            {studies.map((s) => (
              <Reveal as="div" key={s._id}>
                <Link
                  href={`/customers/${s.slug}`}
                  className="card group flex h-full flex-col p-7 transition-colors hover:border-line-strong"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-display text-lg font-bold text-ink">
                      {s.customer}
                    </span>
                    {s.industry && (
                      <span className="font-mono text-[0.7rem] uppercase tracking-[0.12em] text-ink-faint">
                        {s.industry}
                      </span>
                    )}
                  </div>
                  {s.metric && (
                    <div className="mt-6 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold text-signal">
                        {s.metric}
                      </span>
                      <span className="text-sm text-ink-dim">{s.metricLabel}</span>
                    </div>
                  )}
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-ink-dim">
                    {s.summary}
                  </p>
                  <span className="mt-6 font-mono text-xs text-signal">
                    Read story →
                  </span>
                </Link>
              </Reveal>
            ))}
          </RevealGroup>
        )}
      </Section>

      <CTA page="customers" />
    </>
  );
}

function EmptyState() {
  return (
    <div className="card flex flex-col items-center justify-center px-6 py-20 text-center">
      <div aria-hidden className="mb-5 h-px w-10 bg-signal" />
      <h2 className="font-display text-xl font-bold text-ink">
        No case studies yet
      </h2>
      <p className="mt-2 max-w-sm text-sm text-ink-dim">
        Case studies are managed in Sanity. Connect a project and publish from{" "}
        <Link href="/studio" className="text-signal underline">
          /studio
        </Link>{" "}
        to see them here.
      </p>
    </div>
  );
}
