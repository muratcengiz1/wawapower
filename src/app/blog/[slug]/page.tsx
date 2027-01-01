import Image from "next/image";
import { notFound } from "next/navigation";

import { BlogCard } from "@/components/shared/BlogCard";
import { Breadcrumbs } from "@/components/shared/Breadcrumbs";
import { JsonLd } from "@/components/shared/JsonLd";
import {
  blogCategoryLabels,
  blogPosts,
  getBlogPostBySlug,
  getBlogPostContent,
} from "@/data/blog";
import { createMetadata, getBreadcrumbSchema } from "@/lib/site";
import { formatDate } from "@/lib/utils";

type PageProps = {
  params: {
    slug: string;
  };
};

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export function generateMetadata({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug);

  if (!post) {
    return createMetadata({
      title: "Yazı Bulunamadı | Wawa Power",
      description: "Talep ettiğiniz blog içeriği bulunamadı.",
      path: "/blog",
    });
  }

  return createMetadata({
    title: `${post.title} | Wawa Power`,
    description: post.description,
    path: `/blog/${post.slug}`,
  });
}

/**
 * Renders an individual MDX blog post page.
 */
export default async function BlogPostPage({ params }: PageProps) {
  const post = getBlogPostBySlug(params.slug);
  const postModule = await getBlogPostContent(params.slug);

  if (!post || !postModule) {
    notFound();
  }

  const PostBody = postModule.default;
  const breadcrumbs = [
    { href: "/", label: "Ana Sayfa" },
    { href: "/blog", label: "Blog" },
    { label: post.title },
  ];
  const relatedPosts = blogPosts.filter((item) => item.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={getBreadcrumbSchema(breadcrumbs)} />
      <section className="pb-16 pt-12">
        <div className="section-shell space-y-8">
          <Breadcrumbs items={breadcrumbs} />
          <article className="mx-auto max-w-4xl space-y-8">
            <div className="space-y-4 text-center">
              <span className="eyebrow">{blogCategoryLabels[post.category]}</span>
              <h1 className="text-balance text-4xl font-bold tracking-tight sm:text-5xl">
                {post.title}
              </h1>
              <p className="text-sm text-slate-500">
                {post.updated
                  ? `Güncellendi: ${formatDate(post.updated)}`
                  : formatDate(post.date)}{" "}
                • {post.readTime} dk okuma
              </p>
              {post.reviewedBy ? (
                <p className="text-sm text-slate-500">Kontrol eden: {post.reviewedBy}</p>
              ) : null}
            </div>
            <div className="relative aspect-[16/8] overflow-hidden rounded-[2rem] bg-slate-100">
              <Image
                src={post.coverImage}
                alt={post.title}
                fill
                className="object-cover"
                sizes="(min-width: 1024px) 70vw, 100vw"
              />
            </div>
            <div className="panel px-6 py-8 sm:px-10 sm:py-10">
              <PostBody />
            </div>
          </article>

          <section className="space-y-6 pt-6">
            <div className="mx-auto max-w-6xl">
              <h2 className="text-2xl font-semibold">Diğer yazılar</h2>
              <div className="mt-6 grid gap-6 lg:grid-cols-3">
                {relatedPosts.map((item) => (
                  <BlogCard key={item.slug} post={item} />
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>
    </>
  );
}
