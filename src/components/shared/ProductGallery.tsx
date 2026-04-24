"use client";

import { useState } from "react";
import Image from "next/image";

/**
 * Provides a lightweight image gallery for product detail pages.
 */
export function ProductGallery({
  images,
  alt,
}: {
  images: string[];
  alt: string;
}) {
  const [activeImage, setActiveImage] = useState(images[0]);

  return (
    <div className="space-y-4">
      <div className="relative aspect-[16/11] overflow-hidden rounded-[2rem] bg-slate-100">
        <Image
          src={activeImage}
          alt={alt}
          fill
          className="object-cover"
          sizes="(min-width: 1024px) 60vw, 100vw"
        />
      </div>
      <div className="grid grid-cols-3 gap-3">
        {images.map((image) => (
          <button
            key={image}
            type="button"
            onClick={() => setActiveImage(image)}
            className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100"
          >
            <Image
              src={image}
              alt={alt}
              fill
              className="object-cover"
              sizes="200px"
            />
          </button>
        ))}
      </div>
    </div>
  );
}
