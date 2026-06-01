import { InfrastructureServicePage } from "@/components/shared/InfrastructureServicePage";
import { infrastructureServices } from "@/data/infrastructure-services";
import { createMetadata } from "@/lib/site";

const service = infrastructureServices.ogAg;

export const metadata = createMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
});

/**
 * Renders the OG-AG electrical network service page.
 */
export default function OgAgServicePage() {
  return <InfrastructureServicePage service={service} />;
}
