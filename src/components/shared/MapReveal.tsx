"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

import { useScenesPaused } from "@/components/shared/SceneControls";

/**
 * Plays the map's entrance once it scrolls into view. Without JavaScript, while paused or with
 * reduced motion the finished map is shown.
 */
export function MapReveal({
  className,
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const paused = useScenesPaused();
  const [state, setState] = useState<"still" | "waiting" | "playing">("still");

  useEffect(() => {
    if (!ref.current || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    setState("waiting");
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setState("playing");
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(ref.current);

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} data-state={paused ? "still" : state} className={className}>
      {children}
    </div>
  );
}
