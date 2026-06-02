import { ContactBannerSection } from "@/components/sections/ContactBannerSection";
import { FeaturedProductsSection } from "@/components/sections/FeaturedProductsSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { LatestPostsSection } from "@/components/sections/LatestPostsSection";
import { QuoteWizardSection } from "@/components/sections/QuoteWizardSection";
import { ReferenceBanner } from "@/components/sections/ReferenceBanner";
import { ServiceAreaSection } from "@/components/sections/ServiceAreaSection";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyWawa } from "@/components/sections/WhyWawa";

/**
 * Renders the Turkish-first marketing homepage.
 */
export default function HomePage() {
  return (
    <>
      <HeroSection />
      <QuoteWizardSection />
      <ServicesOverview />
      <WhyWawa />
      <FeaturedProductsSection />
      <ServiceAreaSection />
      <ReferenceBanner />
      <LatestPostsSection />
      <ContactBannerSection />
    </>
  );
}
