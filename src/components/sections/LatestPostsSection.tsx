import { BlogCard } from "@/components/shared/BlogCard";
import { DotScene } from "@/components/shared/DotScene";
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
        <div className="grid gap-6 pb-11 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-center lg:gap-10">
          <SectionHeading
            eyebrow="Blog"
            title="Enerji gündemini ve uygulama rehberlerini takip edin"
            description="Şarj altyapısı, GES yatırımları ve teknik seçimler için sade ama profesyonel içerikler hazırlıyoruz."
          />
          <DotScene
            shapes={["bolt", "panel"]}
            surface="light"
            advance="scroll"
            label="Güneş paneli görseli"
            className="h-44 sm:h-56"
          />
        </div>
        <div className="grid gap-6 lg:grid-cols-3">
          {latestPosts.map((post) => (
            <BlogCard key={post.slug} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
