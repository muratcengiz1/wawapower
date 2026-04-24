"use client";

import { useState } from "react";
import Link from "next/link";

import { ProductCard } from "@/components/shared/ProductCard";
import { chargingBrands, chargingCategoryLabels } from "@/data/products";
import type { ChargingProductCategory, Product } from "@/types";

/**
 * Filters and displays the EV charging catalogue with category tabs and sidebar filters.
 */
export function ChargingCatalog({
  products,
  activeCategory,
}: {
  products: Product[];
  activeCategory?: ChargingProductCategory;
}) {
  const [brand, setBrand] = useState("all");
  const [powerRange, setPowerRange] = useState("all");
  const [priceMode, setPriceMode] = useState("all");
  const [stockOnly, setStockOnly] = useState(false);

  const filteredProducts = products.filter((product) => {
    const brandMatches = brand === "all" || product.brand === brand;
    const priceMatches =
      priceMode === "all" ||
      (priceMode === "fixed" && !product.price_on_request) ||
      (priceMode === "request" && product.price_on_request);
    const stockMatches = !stockOnly || product.in_stock;
    const powerMatches =
      powerRange === "all" ||
      (powerRange === "up-to-11" && product.power_kw <= 11) ||
      (powerRange === "11-to-30" &&
        product.power_kw > 11 &&
        product.power_kw <= 30) ||
      (powerRange === "30-plus" && product.power_kw > 30);

    return brandMatches && priceMatches && stockMatches && powerMatches;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        <CategoryTab href="/urunler/sarj-istasyonlari" active={!activeCategory}>
          Tümü
        </CategoryTab>
        {Object.entries(chargingCategoryLabels).map(([key, label]) => (
          <CategoryTab
            key={key}
            href={`/urunler/sarj-istasyonlari/${key}`}
            active={activeCategory === key}
          >
            {label}
          </CategoryTab>
        ))}
      </div>

      <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel h-fit p-6">
          <div className="space-y-6">
            <FilterGroup title="Güç Aralığı">
              <select
                className="input-shell"
                value={powerRange}
                onChange={(event) => setPowerRange(event.target.value)}
              >
                <option value="all">Tüm güçler</option>
                <option value="up-to-11">11 kW ve altı</option>
                <option value="11-to-30">11 kW - 30 kW</option>
                <option value="30-plus">30 kW üzeri</option>
              </select>
            </FilterGroup>
            <FilterGroup title="Marka">
              <select
                className="input-shell"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
              >
                <option value="all">Tüm markalar</option>
                {chargingBrands.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FilterGroup>
            <FilterGroup title="Fiyat">
              <select
                className="input-shell"
                value={priceMode}
                onChange={(event) => setPriceMode(event.target.value)}
              >
                <option value="all">Tümü</option>
                <option value="fixed">Fiyatı görünen ürünler</option>
                <option value="request">Teklifle sunulan ürünler</option>
              </select>
            </FilterGroup>
            <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(event) => setStockOnly(event.target.checked)}
              />
              Sadece stokta olanları göster
            </label>
          </div>
        </aside>

        <div className="space-y-5">
          <p className="text-sm text-slate-500">
            {filteredProducts.length} ürün listeleniyor.
          </p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Styles an individual category tab link.
 */
function CategoryTab({
  href,
  active,
  children,
}: {
  href: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
        active
          ? "bg-primary text-white shadow-lg shadow-primary/20"
          : "border border-slate-200 bg-white text-slate-700 hover:border-primary/20 hover:text-primary"
      }`}
    >
      {children}
    </Link>
  );
}

/**
 * Wraps a sidebar filter block with a heading.
 */
function FilterGroup({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="space-y-3">
      <h2 className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-500">
        {title}
      </h2>
      {children}
    </div>
  );
}
