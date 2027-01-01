"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";

const placeholder = (
  <div className="flex h-[58rem] items-center justify-center rounded-[1.5rem] bg-[#E9F0F8] text-sm text-slate-600 sm:h-[64rem] lg:h-[43rem]">
    Harita yükleniyor
  </div>
);

const StationExplorer = dynamic(
  () => import("@/components/shared/StationExplorer").then((module) => module.StationExplorer),
  { ssr: false, loading: () => placeholder }
);

/**
 * Loads the map and its data only when the visitor comes close to it, so the page opens as fast as
 * before.
 */
export function StationExplorerLoader() {
  const ref = useRef<HTMLDivElement>(null);
  const [isNear, setIsNear] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: "800px 0px" }
    );
    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return <div ref={ref}>{isNear ? <StationExplorer /> : placeholder}</div>;
}
