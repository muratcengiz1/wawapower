"use client";

import { useEffect, useRef } from "react";
import { RotateCcw } from "lucide-react";

import {
  SceneControls,
  sceneControlClass,
  useScenesPaused,
} from "@/components/shared/SceneControls";
import { pausedStore, watchTilt } from "@/lib/dot-scene/shared-state";
import {
  createStreetScene,
  type StreetData,
  type StreetScene as Scene,
} from "@/lib/street-scene";
import { cn } from "@/lib/utils";

/**
 * Renders a heading and the descent from the map to the office building. Leave 44px free below
 * it for the controls.
 */
export function StreetScene({
  data,
  title,
  label,
  className,
}: {
  data: StreetData;
  title: string;
  label: string;
  /** Sets the size of the canvas area. */
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const paused = useScenesPaused();

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const scene = createStreetScene(canvasRef.current, data);
    sceneRef.current = scene;
    const stopTilt = watchTilt();

    return () => {
      stopTilt();
      scene?.destroy();
      sceneRef.current = null;
    };
  }, [data]);

  useEffect(() => {
    sceneRef.current?.setPaused(paused);
  }, [paused, data]);

  const replay = () => {
    sceneRef.current?.replay();
    pausedStore.set(false);
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <button
          type="button"
          onClick={replay}
          className={cn(sceneControlClass.dark, "min-w-11 shrink-0 sm:px-3")}
        >
          <RotateCcw className="size-4" />
          <span className="sr-only sm:not-sr-only">Yeniden oynat</span>
        </button>
      </div>
      <div className={cn("relative", className)}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full touch-pan-y [mask-image:linear-gradient(transparent,#000_12%,#000_92%,transparent)]"
        />
      </div>
      <SceneControls surface="dark" />
    </div>
  );
}
