import { InfrastructureServicePage } from "@/components/shared/InfrastructureServicePage";
import { infrastructureServices } from "@/data/infrastructure-services";
import { createMetadata } from "@/lib/site";

const service = infrastructureServices.yeralti;

export const metadata = createMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
});

/**
 * Renders the underground electrical infrastructure service page.
 */
export default function UndergroundServicePage() {
  return <InfrastructureServicePage service={service} />;
}
