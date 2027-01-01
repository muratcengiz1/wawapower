import { ArrowRight } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { StationExplorerLoader } from "@/components/shared/StationExplorerLoader";
import { TrackedLink } from "@/components/shared/TrackedLink";
import { buttonVariants } from "@/components/ui/button";
import stationData from "@/data/konya-stations.json";
import type { Station } from "@/lib/station-map";
import { cn, formatDate } from "@/lib/utils";

/**
 * Shows Konya's public charging stations on the home page.
 */
export function ChargingMapSection() {
  const stations = stationData.stations as Station[];
  const sockets = stations.flatMap((station) => station.sockets);
  const count = (kind?: string) => {
    const groups = sockets.filter(([type]) => !kind || type === kind);

    return groups.reduce((sum, [, , amount]) => sum + amount, 0).toLocaleString("tr-TR");
  };

  return (
    <section id="konya-sarj-haritasi" className="scroll-mt-24 py-16 sm:py-20">
      <div className="section-shell space-y-8">
        <SectionHeading
          eyebrow="Konya Şarj Haritası"
          title="Konya’da aracınızı nerede şarj edebilirsiniz?"
          description={`Konya genelinde halka açık ${stations.length} istasyon ve ${count()} soket var. Soketlerin ${count("DC")} tanesi DC hızlı şarj veriyor.`}
        />
        <StationExplorerLoader />
        <div className="flex flex-col gap-5 border-t border-slate-200 pt-6 md:flex-row md:items-center md:justify-between">
          <p className="max-w-2xl text-xs leading-6 text-slate-500">
            Kaynak: EPDK şarj istasyonu kayıtları, {formatDate(stationData.updated)}. Harita verisi:
            © OpenStreetMap katkıda bulunanlar. Anlık doluluk ve fiyat bu kayıtlarda yer almaz, yola
            çıkmadan önce işletmecinin uygulamasına bakın.
          </p>
          <TrackedLink
            href="/iletisim"
            eventName="cta_click"
            eventParams={{ location: "charging_map" }}
            className={cn(buttonVariants(), "h-12 shrink-0 rounded-full px-6")}
          >
            İş yerinize istasyon kuralım
            <ArrowRight className="ml-1 size-4" />
          </TrackedLink>
        </div>
      </div>
    </section>
  );
}
