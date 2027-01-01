import { ContactMap } from "@/components/shared/ContactMap";
import { GoogleMapsLink } from "@/components/shared/GoogleMapsLink";
import { StreetScene } from "@/components/shared/StreetScene";
import { siteConfig } from "@/data/site";
import { getStreetData } from "@/lib/contact-map";

const { block, street, floor, floorCount, unit } = siteConfig.office;
const floorText = `${floor}. kat, daire ${unit}`;
const streetData = getStreetData({
  storeys: floorCount,
  officeStorey: floor,
  title: floorText,
  subtitle: `${street}, ${block}`,
});

/**
 * Shows the office on our own map and the way down to its building.
 */
export function ContactLocationSection() {
  return (
    <div className="section-shell mt-8 grid gap-8 lg:grid-cols-2">
      <div className="panel flex min-w-0 flex-col overflow-hidden p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
          <h2 className="text-2xl font-semibold">Haritadaki yerimiz</h2>
          <GoogleMapsLink />
        </div>
        <ContactMap
          label={`Wawa Power'ın ${street} üzerindeki yerini, bina girişlerini ve otoparktan girişi gösteren harita`}
          className="mt-4 min-h-80 flex-1 sm:min-h-[28rem]"
        />
      </div>
      <div className="gradient-hero min-w-0 overflow-hidden rounded-[2rem] p-5 pb-14 text-white sm:p-6 sm:pb-16">
        <StreetScene
          data={streetData}
          title="Binamız ve katımız"
          label={`${street} üzerindeki ${block} binası, ${floorText}. Bina girişleri iki kısa kenarda, otoparktan giriş ofisin bulunduğu cephede.`}
          className="-mx-5 mt-4 h-80 sm:-mx-6 sm:h-[26rem]"
        />
      </div>
    </div>
  );
}
