import { BlogCard } from "@/components/shared/BlogCard";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { getLatestBlogPosts } from "@/data/blog";

/**
 * Displays the latest three blog posts on the home page.
 */
export function LatestPostsSection() {
  const latestPosts = getLatestBlogPosts();

  return (
    <section className="py-16 sm:py-20">
      <div className="section-shell space-y-10">
        <SectionHeading
          eyebrow="Blog"
          title="Enerji gündemini ve uygulama rehberlerini takip edin"
          description="Şarj altyapısı, GES yatırımları ve teknik seçimler için sade ama profesyonel içerikler hazırlıyoruz."
        />
        <div className="grid gap-6 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
