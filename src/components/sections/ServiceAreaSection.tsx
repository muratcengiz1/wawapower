import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPinned } from "lucide-react";

import { SectionHeading } from "@/components/shared/SectionHeading";
import { buttonVariants } from "@/components/ui/button";
import { serviceAreas } from "@/data/site";
import { cn } from "@/lib/utils";

/**
 * Showcases the active service area and local reach.
 */
export function ServiceAreaSection() {
  return (
    <section className="bg-white py-16 sm:py-20">
      <div className="section-shell grid gap-10 lg:grid-cols-[1fr_0.9fr] lg:items-center">
        <div className="panel overflow-hidden p-5 sm:p-6">
          <Image
            src="/images/ic-anadolu-servis.svg"
            alt="Wawa Power İç Anadolu hizmet bölgesi harita görseli"
            width={900}
            height={640}
            className="h-auto w-full rounded-[1.5rem]"
          />
        </div>
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Hizmet Bölgesi"
            title="İç Anadolu odağında hızlı keşif ve kurulum organizasyonu"
            description="Konya merkezli ekibimizle çevre illerde keşif planlama, kurulum ve bakım hizmetlerini aynı standartta sürdürüyoruz."
          />
          <div className="grid gap-3">
            {serviceAreas.map((area) => (
              <div key={area.il} className="panel flex items-start gap-4 p-4">
                <div className="flex size-11 items-center justify-center rounded-2xl bg-secondary/10 text-secondary">
                  <MapPinned className="size-5" />
                </div>
                <div>
                  <p className="font-semibold text-secondary">
                    {area.il} {area.oncelikli ? "• Öncelikli saha" : ""}
                  </p>
                  <p className="mt-1 text-sm leading-7 text-slate-600">
                    {area.aciklama}
                  </p>
                </div>
              </div>
            ))}
          </div>
          <Link
            href="/iletisim"
            className={cn(
              buttonVariants(),
              "h-12 rounded-full bg-primary px-6 text-white shadow-lg shadow-primary/20 hover:bg-primary-700"
            )}
          >
            Bölgenizde hizmet var mı?
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
