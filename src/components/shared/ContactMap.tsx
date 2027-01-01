import { MapReveal } from "@/components/shared/MapReveal";
import { MAP_HALF_SIZE, mapDrawing } from "@/lib/contact-map";
import { cn } from "@/lib/utils";

import styles from "./ContactMap.module.css";

/**
 * Renders our own map around the office, drawn from OpenStreetMap data in the site's colours.
 */
export function ContactMap({ label, className }: { label: string; className?: string }) {
  const { buildings, target, roads, mainStreet, labels, pin, entrances } = mapDrawing;

  return (
    <MapReveal
      className={cn("relative overflow-hidden rounded-[1.5rem] bg-[#E9F0F8]", styles.map, className)}
    >
      <svg
        viewBox={`${-MAP_HALF_SIZE} ${-MAP_HALF_SIZE} ${MAP_HALF_SIZE * 2} ${MAP_HALF_SIZE * 2}`}
        role="img"
        aria-label={label}
        className="absolute left-1/2 top-1/2 w-[1060px] max-w-none -translate-x-1/2 -translate-y-1/2"
      >
        <path d={buildings} className="fill-[#CFDCEC]" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          {roads.map(({ kind, width, path }) => (
            <path key={kind} d={path} strokeWidth={width} className="stroke-white" />
          ))}
          <path
            d={mainStreet.path}
            strokeWidth={mainStreet.width}
            pathLength={1}
            className={cn("stroke-secondary", styles.street)}
          />
        </g>
        <path d={target} className="fill-primary" />
        {labels.map(({ name, path, offset, main }, index) => (
          <g key={name}>
            <path id={`map-label-${index}`} d={path} fill="none" />
            <text
              dy={6}
              textAnchor="middle"
              strokeWidth={4}
              strokeLinejoin="round"
              paintOrder="stroke"
              className={
                main
                  ? "fill-white stroke-secondary text-[21px] font-bold"
                  : "fill-foreground stroke-white text-[18px] font-medium"
              }
            >
              <textPath href={`#map-label-${index}`} startOffset={offset}>
                {name}
              </textPath>
            </text>
          </g>
        ))}
        <g className={styles.entrances}>
          {entrances.map(({ kind, label: name, path, head, start, labelAt }) => {
            const isParking = kind === "parking";

            return (
              <g key={path} strokeLinecap="round" strokeLinejoin="round">
                <path d={path} fill="none" strokeWidth={12} className="stroke-white" />
                <path d={head} strokeWidth={6} className="fill-white stroke-white" />
                <path
                  d={path}
                  fill="none"
                  strokeWidth={6}
                  className={isParking ? "stroke-secondary" : "stroke-accent"}
                />
                <path d={head} className={isParking ? "fill-secondary" : "fill-accent"} />
                {isParking ? (
                  <g transform={`translate(${start.x} ${start.y})`}>
                    <rect
                      x={-14}
                      y={-14}
                      width={28}
                      height={28}
                      rx={7}
                      strokeWidth={3}
                      className="fill-secondary stroke-white"
                    />
                    <text dy={7} textAnchor="middle" className="fill-white text-[20px] font-bold">
                      P
                    </text>
                  </g>
                ) : null}
                <text
                  x={labelAt.x}
                  y={labelAt.y}
                  dy={6}
                  textAnchor="middle"
                  strokeWidth={5}
                  paintOrder="stroke"
                  className="fill-foreground stroke-white text-[18px] font-bold"
                >
                  {name}
                </text>
              </g>
            );
          })}
        </g>
        <g transform={`translate(${pin.x} ${pin.y})`}>
          <circle r={26} fill="none" strokeWidth={3} className={cn("stroke-accent", styles.ring)} />
          <circle
            r={26}
            fill="none"
            strokeWidth={3}
            className={cn("stroke-accent", styles.ring, styles.ringLate)}
          />
          <g className={styles.pin}>
            <path
              d="M0 0C-5-15-21-24-21-41a21 21 0 1 1 42 0C21-24 5-15 0 0Z"
              strokeWidth={3}
              className="fill-primary stroke-white"
            />
            <circle cy={-41} r={8} className="fill-white" />
          </g>
        </g>
      </svg>
      <a
        href="https://www.openstreetmap.org/copyright"
        target="_blank"
        rel="noreferrer"
        className="absolute bottom-0 right-0 rounded-tl-xl bg-white/90 px-3 py-2.5 text-xs text-slate-600 transition hover:text-secondary"
      >
        © OpenStreetMap katkıda bulunanlar
      </a>
    </MapReveal>
  );
}
