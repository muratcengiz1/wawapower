import type { MDXComponents } from "mdx/types";
import Link from "next/link";

/**
 * Provides consistent typography styles for imported MDX content.
 */
export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    h2: ({ className, ...props }) => (
      <h2
        className={`mt-10 text-2xl font-semibold tracking-tight text-secondary first:mt-0 ${className ?? ""}`}
        {...props}
      />
    ),
    h3: ({ className, ...props }) => (
      <h3
        className={`mt-8 text-xl font-semibold tracking-tight text-secondary ${className ?? ""}`}
        {...props}
      />
    ),
    p: ({ className, ...props }) => (
      <p
        className={`mt-4 text-base leading-8 text-slate-700 ${className ?? ""}`}
        {...props}
      />
    ),
    ul: ({ className, ...props }) => (
      <ul
        className={`mt-4 list-disc space-y-3 pl-6 text-slate-700 ${className ?? ""}`}
        {...props}
      />
    ),
    ol: ({ className, ...props }) => (
      <ol
        className={`mt-4 list-decimal space-y-3 pl-6 text-slate-700 ${className ?? ""}`}
        {...props}
      />
    ),
    li: ({ className, ...props }) => (
      <li className={`pl-1 ${className ?? ""}`} {...props} />
    ),
    a: ({ className, href = "", ...props }) => (
      <Link
        href={href}
        className={`font-medium text-secondary underline underline-offset-4 hover:text-primary ${className ?? ""}`}
        {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...props}
      />
    ),
    blockquote: ({ className, ...props }) => (
      <blockquote
        className={`mt-6 rounded-2xl border border-primary/15 bg-primary/5 px-5 py-4 text-slate-700 ${className ?? ""}`}
        {...props}
      />
    ),
    ...components,
  };
}
