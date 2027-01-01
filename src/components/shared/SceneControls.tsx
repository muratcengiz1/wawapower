"use client";

import { useSyncExternalStore } from "react";
import { Pause, Play, Smartphone } from "lucide-react";

import type { Surface } from "@/lib/dot-scene/engine";
import { asksForTiltStore, pausedStore, requestTilt } from "@/lib/dot-scene/shared-state";
import { cn } from "@/lib/utils";

const baseClass =
  "inline-flex h-11 items-center justify-center gap-2 rounded-full text-sm font-medium transition focus-visible:outline focus-visible:outline-2 motion-reduce:hidden";

export const sceneControlClass: Record<Surface, string> = {
  dark: cn(baseClass, "text-white/75 hover:text-white focus-visible:outline-white"),
  light: cn(baseClass, "text-slate-500 hover:text-secondary focus-visible:outline-secondary"),
};

/** True while the visitor has paused the page's animations. */
export const useScenesPaused = () =>
  useSyncExternalStore(pausedStore.subscribe, pausedStore.get, () => false);

/**
 * Pause and tilt buttons for an animated scene. They hang in the 44px gap below their parent,
 * so dots never cross them and showing the tilt button does not move the text.
 */
export function SceneControls({ surface }: { surface: Surface }) {
  const paused = useScenesPaused();
  const asksForTilt = useSyncExternalStore(
    asksForTiltStore.subscribe,
    asksForTiltStore.get,
    () => false
  );

  return (
    <div className="absolute inset-x-0 top-full flex h-11 items-center justify-end">
      {asksForTilt ? (
        <button
          type="button"
          onClick={requestTilt}
          className={cn(sceneControlClass[surface], "mx-auto whitespace-nowrap px-2")}
        >
          <Smartphone className="size-4" />
          Telefonu eğerek oynat
        </button>
      ) : null}
      <button
        type="button"
        onClick={() => pausedStore.set(!paused)}
        className={cn(sceneControlClass[surface], "min-w-11 shrink-0 sm:px-3")}
      >
        {paused ? <Play className="size-4" /> : <Pause className="size-4" />}
        <span className="sr-only sm:not-sr-only">
          {paused ? "Animasyonu başlat" : "Animasyonu durdur"}
        </span>
      </button>
    </div>
  );
}
