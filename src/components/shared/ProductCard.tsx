import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BatteryCharging, Building2, Layers3 } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import type { Product } from "@/types";
import { chargingCategoryLabels } from "@/data/products";
import { formatCurrency } from "@/lib/utils";

/**
 * Displays a single EV charging product card.
 */
export function ProductCard({ product, href }: { product: Product; href?: string }) {
  return (
    <article className="panel overflow-hidden">
      <div className="relative aspect-[16/11] overflow-hidden bg-slate-100">
        <Image
          src={product.images[0]}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(min-width: 1280px) 30vw, (min-width: 768px) 45vw, 100vw"
        />
      </div>
      <div className="space-y-5 p-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
          <span className="rounded-full bg-primary/10 px-3 py-1 text-primary">
            {chargingCategoryLabels[product.category]}
          </span>
          <span>{product.brand}</span>
        </div>
        <div>
          <h3 className="text-xl font-semibold">{product.name}</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">{product.description}</p>
        </div>
        <div className="grid grid-cols-3 gap-3 rounded-3xl bg-slate-50 p-4 text-sm">
          <div>
            <BatteryCharging className="mb-2 size-4 text-primary" />
            <p className="font-semibold text-secondary">{product.power_kw} kW</p>
            <p className="text-slate-500">Güç</p>
          </div>
          <div>
            <Layers3 className="mb-2 size-4 text-primary" />
            <p className="font-semibold text-secondary">{product.current_a} A</p>
            <p className="text-slate-500">Akım</p>
          </div>
          <div>
            <Building2 className="mb-2 size-4 text-primary" />
            <p className="font-semibold text-secondary">{product.phases} Faz</p>
            <p className="text-slate-500">Altyapı</p>
          </div>
        </div>
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-lg font-semibold text-secondary">
              {product.price_on_request ? "Fiyat Alın" : formatCurrency(product.price)}
            </p>
            <p className="text-sm text-slate-500">
              {product.in_stock ? "Stokta" : "Siparişle"}
            </p>
          </div>
          <Link
            href={href ?? `/urunler/sarj-istasyonlari/${product.slug}`}
            className={buttonVariants({
              variant: "outline",
              className: "h-11 rounded-full px-5",
            })}
          >
            İncele
            <ArrowRight className="ml-2 size-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
