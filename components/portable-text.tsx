import {
  PortableText as PT,
  type PortableTextComponents,
} from "@portabletext/react";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";

const components: PortableTextComponents = {
  block: {
    normal: ({ children }) => (
      <p className="mt-5 leading-relaxed text-ink-dim">{children}</p>
    ),
    h2: ({ children }) => (
      <h2 className="mt-12 text-h2 font-bold text-ink">{children}</h2>
    ),
    h3: ({ children }) => (
      <h3 className="mt-9 text-h3 font-bold text-ink">{children}</h3>
    ),
    blockquote: ({ children }) => (
      <blockquote className="mt-7 border-l-2 border-signal pl-5 text-lead text-ink">
        {children}
      </blockquote>
    ),
  },
  marks: {
    strong: ({ children }) => (
      <strong className="font-semibold text-ink">{children}</strong>
    ),
    code: ({ children }) => (
      <code className="rounded bg-surface-2 px-1.5 py-0.5 font-mono text-[0.85em] text-signal">
        {children}
      </code>
    ),
    link: ({ children, value }) => (
      <a
        href={value?.href}
        className="text-signal underline underline-offset-2"
        rel="noopener noreferrer"
      >
        {children}
      </a>
    ),
  },
  types: {
    image: ({ value }) => {
      const url = urlFor(value)?.width(1400).fit("max").auto("format").url();
      if (!url) return null;
      return (
        <span className="mt-8 block overflow-hidden rounded-lg border border-line">
          <Image
            src={url}
            alt={value?.alt ?? ""}
            width={1400}
            height={788}
            className="h-auto w-full"
          />
        </span>
      );
    },
  },
  list: {
    bullet: ({ children }) => (
      <ul className="mt-5 space-y-2 text-ink-dim">{children}</ul>
    ),
    number: ({ children }) => (
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-ink-dim">{children}</ol>
    ),
  },
  listItem: {
    bullet: ({ children }) => (
      <li className="flex gap-3">
        <span aria-hidden className="mt-2.5 size-1.5 shrink-0 rounded-full bg-signal" />
        <span>{children}</span>
      </li>
    ),
  },
};

export function PortableText({ value }: { value: unknown }) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return <PT value={value as any} components={components} />;
}
