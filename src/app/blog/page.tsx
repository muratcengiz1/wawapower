import { BlogExplorer } from "@/components/shared/BlogExplorer";
import { PageHero } from "@/components/shared/PageHero";
import { blogPosts } from "@/data/blog";
import { createMetadata } from "@/lib/site";

export const metadata = createMetadata({
  title: "Blog | Wawa Power — Konya",
  description:
    "EV şarj, GES ve enerji altyapısı üzerine teknik rehberler, haberler ve yatırım notlarını okuyun.",
  path: "/blog",
});

/**
 * Renders the blog archive page with category filters.
 */
export default function BlogPage() {
  return (
    <>
      <PageHero
        eyebrow="Blog"
        title="Enerji dönüşümüne dair güncel içerikler"
        description="EV şarj, GES ve teknik rehber başlıklarında karar vermeyi kolaylaştıran sade ama güçlü içerikler hazırlıyoruz."
        primaryCta={{ href: "/iletisim", label: "Uzmanla Görüş" }}
      />
      <section className="pb-16">
        <div className="section-shell">
          <BlogExplorer posts={blogPosts} />
        </div>
      </section>
    </>
  );
}
