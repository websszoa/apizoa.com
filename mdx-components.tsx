import Link from "next/link";
import type { MDXComponents } from "mdx/types";

import { createHeadingId } from "@/lib/utils";

const components = {
  h2: ({ children }) => (
    <h2
      id={createHeadingId(String(children))}
      className="scroll-mt-36 mt-12 font-cafe24 text-2xl font-bold text-foreground first:mt-0 sm:text-3xl"
    >
      {children}
    </h2>
  ),
  h3: ({ children }) => (
    <h3 className="mt-9 font-cafe24 text-xl font-bold text-foreground sm:text-2xl">
      {children}
    </h3>
  ),
  p: ({ children }) => <p className="mt-5 leading-7">{children}</p>,
  ul: ({ children }) => (
    <ul className="mt-5 list-disc space-y-1 pl-3 marker:text-emerald-600">
      {children}
    </ul>
  ),
  ol: ({ children }) => (
    <ol className="mt-5 list-decimal space-y-1 pl-6 marker:font-medium marker:text-foreground">
      {children}
    </ol>
  ),
  li: ({ children }) => <li className="pl-1">{children}</li>,
  strong: ({ children }) => (
    <strong className="font-bold text-foreground">{children}</strong>
  ),
  a: ({ href = "", children }) => {
    const isExternal = href.startsWith("http://") || href.startsWith("https://");

    return (
      <Link
        href={href}
        className="font-medium text-emerald-700 underline underline-offset-4"
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {children}
      </Link>
    );
  },
  blockquote: ({ children }) => (
    <blockquote className="mt-6 border-l-2 border-emerald-500 bg-emerald-500/5 px-5 py-3 text-foreground [&>p]:mt-0">
      {children}
    </blockquote>
  ),
  pre: ({ children }) => (
    <div className="mt-6 overflow-hidden rounded-xl border border-zinc-800 bg-zinc-950 shadow-sm">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="size-2.5 rounded-full bg-red-400" />
          <span className="size-2.5 rounded-full bg-amber-400" />
          <span className="size-2.5 rounded-full bg-emerald-400" />
        </div>
        <span className="font-mono text-[11px] tracking-widest text-zinc-500">
          CODE
        </span>
      </div>
      <pre className="overflow-x-auto p-5 font-mono text-sm leading-7 text-zinc-100 [&>code]:bg-transparent [&>code]:p-0 [&>code]:text-inherit">
        {children}
      </pre>
    </div>
  ),
  code: ({ children }) => (
    <code className="rounded bg-muted px-1.5 py-1 font-mono text-[0.9em] text-foreground">
      {children}
    </code>
  ),
} satisfies MDXComponents;

export function useMDXComponents(): MDXComponents {
  return components;
}
