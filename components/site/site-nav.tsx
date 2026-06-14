"use client";

/**
 * Sticky top nav. Gains a hairline + blur on scroll. Mobile toggles a CSS
 * drawer (no Framer here — keeps the bundle off the critical path). Active
 * route is marked with the signal accent.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { primaryNav, site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { trackSection } from "@/lib/analytics";
import { Logo } from "./logo";
import { Button } from "@/components/ui/button";

export function SiteNav() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile drawer on navigation — adjust state during render
  // (React's recommended pattern) rather than in an effect.
  const [lastPath, setLastPath] = useState(pathname);
  if (pathname !== lastPath) {
    setLastPath(pathname);
    setOpen(false);
  }

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname.startsWith(href);

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-colors duration-300",
        scrolled
          ? "border-b border-line bg-void/70 backdrop-blur-xl"
          : "border-b border-transparent",
      )}
    >
      <nav className="mx-auto flex h-16 max-w-[var(--container-max)] items-center justify-between px-5 sm:px-8 lg:px-12">
        <Logo />

        <div className="hidden items-center gap-1 lg:flex">
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => trackSection("nav", "primary", "click")}
              className={cn(
                "rounded-full px-3.5 py-2 text-sm transition-colors",
                isActive(link.href) ? "text-ink" : "text-ink-dim hover:text-ink",
              )}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-2 lg:flex">
          <Button href="/platform" variant="ghost" size="sm">
            Sign in
          </Button>
          <Button href="/pricing" size="sm" arrow track={["nav", "cta", "click"]}>
            Start free
          </Button>
        </div>

        {/* Mobile trigger */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="flex size-10 items-center justify-center rounded-full border border-line text-ink lg:hidden"
        >
          <div className="relative h-3 w-4">
            <span
              className={cn(
                "absolute left-0 top-0 h-px w-4 bg-current transition-transform duration-300",
                open && "top-1.5 rotate-45",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-1.5 h-px w-4 bg-current transition-opacity duration-200",
                open && "opacity-0",
              )}
            />
            <span
              className={cn(
                "absolute left-0 top-3 h-px w-4 bg-current transition-transform duration-300",
                open && "top-1.5 -rotate-45",
              )}
            />
          </div>
        </button>
      </nav>

      {/* CSS drawer */}
      <div
        className={cn(
          "overflow-hidden bg-void/95 backdrop-blur-xl transition-[max-height,opacity] duration-300 ease-[var(--ease-out-quint)] lg:hidden",
          open
            ? "max-h-[85vh] border-t border-line opacity-100"
            : "max-h-0 opacity-0",
        )}
      >
        <div className="flex flex-col gap-1 px-5 py-5 sm:px-8">
          {primaryNav.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "rounded-lg px-3 py-3 text-lg",
                isActive(link.href) ? "text-signal" : "text-ink-dim",
              )}
            >
              {link.label}
            </Link>
          ))}
          <Button
            href="/pricing"
            className="mt-3 w-full"
            arrow
            track={["nav", "mobilecta", "click"]}
          >
            Start free
          </Button>
        </div>
      </div>

      <span className="sr-only">{site.name} navigation</span>
    </header>
  );
}
