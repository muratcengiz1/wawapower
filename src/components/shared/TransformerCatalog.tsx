"use client";

import { useState } from "react";
import Link from "next/link";

import { TransformerCard } from "@/components/shared/TransformerCard";
import {
  transformerBrands,
  transformerCategoryLabels,
} from "@/data/transformers";
import type { TransformerCategory, TransformerProduct } from "@/types";

/**
 * Filters and displays transformer products with shared listing controls.
 */
export function TransformerCatalog({
  products,
  activeCategory,
}: {
  products: TransformerProduct[];
  activeCategory?: TransformerCategory;
}) {
  const [brand, setBrand] = useState("all");
  const [powerRange, setPowerRange] = useState("all");
  const [stockOnly, setStockOnly] = useState(false);

  const filteredProducts = products.filter((product) => {
    const brandMatches = brand === "all" || product.brand === brand;
    const stockMatches = !stockOnly || product.in_stock;
    const powerMatches =
      powerRange === "all" ||
      (powerRange === "up-to-1000" && product.power_kva <= 1000) ||
      (powerRange === "1000-to-5000" &&
        product.power_kva > 1000 &&
        product.power_kva <= 5000) ||
      (powerRange === "5000-plus" && product.power_kva > 5000);

    return brandMatches && stockMatches && powerMatches;
  });

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-3">
        <CategoryTab href="/urunler/transformatorler" active={!activeCategory}>
          Tümü
        </CategoryTab>
        {Object.entries(transformerCategoryLabels).map(([key, label]) => (
          <CategoryTab
            key={key}
            href={`/urunler/transformatorler/${key}`}
            active={activeCategory === key}
          >
            {label}
          </CategoryTab>
        ))}
      </div>

      <div className="grid gap-8 xl:grid-cols-[280px_minmax(0,1fr)]">
        <aside className="panel h-fit p-6">
          <div className="space-y-6">
            <FilterGroup title="Kapasite">
              <select
                className="input-shell"
                value={powerRange}
                onChange={(event) => setPowerRange(event.target.value)}
              >
                <option value="all">Tüm kapasite aralıkları</option>
                <option value="up-to-1000">1000 kVA ve altı</option>
                <option value="1000-to-5000">1000 - 5000 kVA</option>
                <option value="5000-plus">5000 kVA üzeri</option>
              </select>
            </FilterGroup>
            <FilterGroup title="Marka">
              <select
                className="input-shell"
                value={brand}
                onChange={(event) => setBrand(event.target.value)}
              >
                <option value="all">Tüm markalar</option>
                {transformerBrands.map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
            </FilterGroup>
            <label className="flex items-center gap-3 rounded-2xl bg-slate-50 px-4 py-3 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={stockOnly}
                onChange={(event) => setStockOnly(event.target.checked)}
              />
              Sadece stokta olanlar
            </label>
          </div>
        </aside>

        <div className="space-y-5">
          <p className="text-sm text-slate-500">
            {filteredProducts.length} transformatör listeleniyor.
          </p>
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredProducts.map((product) => (
              <TransformerCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Styles an individual transformer category tab link.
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
          ? "bg-secondary text-white shadow-lg shadow-secondary/20"
          : "border border-slate-200 bg-white text-slate-700 hover:border-accent/20 hover:text-accent"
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
