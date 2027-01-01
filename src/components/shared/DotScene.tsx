"use client";

import { useEffect, useRef } from "react";

import { SceneControls, useScenesPaused } from "@/components/shared/SceneControls";
import {
  createDotScene,
  type DotScene as Scene,
  type DotSceneOptions,
} from "@/lib/dot-scene/engine";
import type { ShapeName } from "@/lib/dot-scene/shapes";
import { watchTilt } from "@/lib/dot-scene/shared-state";
import { cn } from "@/lib/utils";

/**
 * Renders an animated dot scene. Several shapes either cycle over time or follow the scroll.
 */
export function DotScene({
  shapes,
  label,
  className,
  surface = "dark",
  advance = "time",
}: Pick<DotSceneOptions, "shapes" | "surface" | "advance"> & {
  label: string;
  /** Sets the height of the canvas area. Leave 44px free below it for the controls. */
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sceneRef = useRef<Scene | null>(null);
  const paused = useScenesPaused();
  // Compared by content, so a new array with the same shapes does not restart the scene.
  const shapeList = shapes.join();

  useEffect(() => {
    if (!canvasRef.current) {
      return;
    }

    const scene = createDotScene(canvasRef.current, {
      shapes: shapeList.split(",") as ShapeName[],
      surface,
      advance,
    });
    sceneRef.current = scene;
    const stopTilt = watchTilt();

    return () => {
      stopTilt();
      scene?.destroy();
      sceneRef.current = null;
    };
  }, [shapeList, surface, advance]);

  useEffect(() => {
    sceneRef.current?.setPaused(paused);
  }, [paused, shapeList, surface, advance]);

  return (
    <div className="relative">
      <div className={cn("relative", className)}>
        <canvas
          ref={canvasRef}
          role="img"
          aria-label={label}
          className="absolute inset-0 size-full touch-pan-y [mask-image:linear-gradient(90deg,transparent,#000_9%,#000_91%,transparent)]"
        />
      </div>
      <SceneControls surface={surface} />
    </div>
  );
}
