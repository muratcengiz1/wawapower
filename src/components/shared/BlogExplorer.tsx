"use client";

import { useState } from "react";

import { BlogCard } from "@/components/shared/BlogCard";
import { blogCategoryLabels } from "@/data/blog";
import type { BlogCategory, BlogPost } from "@/types";

/**
 * Adds category filtering to the blog archive page.
 */
export function BlogExplorer({ posts }: { posts: BlogPost[] }) {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | "all">("all");

  const filteredPosts =
    activeCategory === "all"
      ? posts
      : posts.filter((post) => post.category === activeCategory);

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        <FilterChip active={activeCategory === "all"} onClick={() => setActiveCategory("all")}>
          Tümü
        </FilterChip>
        {Object.entries(blogCategoryLabels).map(([key, label]) => (
          <FilterChip
            key={key}
            active={activeCategory === key}
            onClick={() => setActiveCategory(key as BlogCategory)}
          >
            {label}
          </FilterChip>
        ))}
      </div>
      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {filteredPosts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}

/**
 * Renders a selectable category chip.
 */
function FilterChip({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-primary text-white shadow-lg shadow-primary/20"
          : "border border-slate-200 bg-white text-slate-700 hover:border-primary/20 hover:text-primary"
      }`}
    >
      {children}
    </button>
  );
}
