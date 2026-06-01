import { InfrastructureServicePage } from "@/components/shared/InfrastructureServicePage";
import { infrastructureServices } from "@/data/infrastructure-services";
import { createMetadata } from "@/lib/site";

const service = infrastructureServices.scada;

export const metadata = createMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
});

/**
 * Renders the SCADA construction and automation service page.
 */
export default function ScadaServicePage() {
  return <InfrastructureServicePage service={service} />;
}
