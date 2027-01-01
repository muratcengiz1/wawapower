import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { blogCategoryLabels, getBlogPostDate } from "@/data/blog";
import type { BlogPost } from "@/types";
import { formatDate } from "@/lib/utils";

/**
 * Displays a single blog post preview card.
 */
export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <article className="panel overflow-hidden">
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
        <Image
          src={post.coverImage}
          alt={post.title}
          fill
          className="object-cover"
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
        />
      </div>
      <div className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          <span className="rounded-full bg-secondary/10 px-3 py-1 text-secondary">
            {blogCategoryLabels[post.category]}
          </span>
          <span>{formatDate(getBlogPostDate(post))}</span>
          <span>{post.readTime} dk</span>
        </div>
        <div>
          <h3 className="text-xl font-semibold">{post.title}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{post.excerpt}</p>
        </div>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-primary transition hover:gap-3"
        >
          Yazıyı Oku
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
