import { SiteNav } from "@/components/site/site-nav";
import { SiteFooter } from "@/components/site/site-footer";
import { TrackClicks } from "@/components/analytics/track-clicks";

/** Chrome for all marketing routes. The Studio route lives outside this group. */
export default function MarketingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-signal focus:px-4 focus:py-2 focus:text-signal-ink"
      >
        Skip to content
      </a>
      <TrackClicks />
      <SiteNav />
      <main id="main" className="flex-1 pt-16">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}
