import Link from "next/link";
import { footerNav, site } from "@/lib/site";
import { Logo } from "./logo";
import { Container } from "@/components/ui/container";
import { NewsletterForm } from "./newsletter-form";

export function SiteFooter() {
  return (
    <footer className="relative mt-auto border-t border-line">
      <Container className="py-16 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm leading-relaxed text-ink-dim">
              {site.tagline}. Catch regressions before your users do.
            </p>
            <NewsletterForm />
          </div>

          {footerNav.map((col) => (
            <div key={col.title}>
              <h3 className="eyebrow !text-ink-faint">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="text-sm text-ink-dim transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-line pt-8 text-sm text-ink-faint sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {site.name}, Inc. A demonstration
            build.
          </p>
          <p className="font-mono text-xs">
            <span className="text-pass">●</span> All systems operational
          </p>
        </div>
      </Container>
    </footer>
  );
}
