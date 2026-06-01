import { InfrastructureServicePage } from "@/components/shared/InfrastructureServicePage";
import { infrastructureServices } from "@/data/infrastructure-services";
import { createMetadata } from "@/lib/site";

const service = infrastructureServices.enerjiNakil;

export const metadata = createMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: service.path,
  keywords: service.keywords,
});

/**
 * Renders the energy transmission line service page.
 */
export default function EnergyTransmissionServicePage() {
  return <InfrastructureServicePage service={service} />;
}
