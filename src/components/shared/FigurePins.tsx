/**
 * Round number used both on a drawing and in the list that explains it.
 */
export function PinNumber({ number, className = "" }: { number: number; className?: string }) {
  return (
    <span
      className={`inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-white ring-2 ring-white sm:size-7 sm:text-sm ${className}`}
    >
      {number}
    </span>
  );
}

/**
 * Places the numbers on a drawing. Positions are percentages of its size.
 */
export function FigurePins({ pins }: { pins: number[][] }) {
  return (
    <div aria-hidden="true">
      {pins.map(([left, top], index) => (
        <span
          key={index}
          className="absolute flex -translate-x-1/2 -translate-y-1/2 drop-shadow"
          style={{ left: `${left}%`, top: `${top}%` }}
        >
          <PinNumber number={index + 1} className="max-sm:size-5 max-sm:text-[11px]" />
        </span>
      ))}
    </div>
  );
}
