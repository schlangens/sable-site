/**
 * Embedded Sanity Studio at /studio. Lives outside the (marketing) group so it
 * renders without site chrome. Shows a notice when no project is configured.
 */
import Link from "next/link";
import { NextStudio } from "next-sanity/studio";
import config from "@/sanity.config";
import { configured } from "@/sanity/env";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  if (!configured) {
    return (
      <div className="grid min-h-screen place-items-center px-6 text-center">
        <div className="max-w-md">
          <p className="eyebrow">Sanity Studio</p>
          <h1 className="mt-4 font-display text-2xl font-bold text-ink">
            Studio not configured
          </h1>
          <p className="mt-3 text-sm text-ink-dim">
            Set <code className="text-signal">NEXT_PUBLIC_SANITY_PROJECT_ID</code>{" "}
            in your environment to enable the embedded CMS.
          </p>
          <Link
            href="/"
            className="mt-6 inline-block text-sm text-signal underline"
          >
            ← Back to site
          </Link>
        </div>
      </div>
    );
  }
  return <NextStudio config={config} />;
}
