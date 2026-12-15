import type { CSSProperties, ReactNode } from "react";

/**
 * A plate is the structural unit of this world: a square panel held inside an
 * ink keyline, with the colour plate sitting behind it slightly out of
 * register. Everything on the page is a plate. Nothing is a card.
 */
export function Plate({
  children,
  className = "",
  as: Tag = "div",
  field = false,
}: {
  children: ReactNode;
  className?: string;
  as?: "div" | "section" | "article" | "aside";
  field?: boolean;
}) {
  return (
    <Tag
      className={[
        "relative border-[3px] border-[var(--hair)]",
        field ? "field-plate" : "bg-[var(--ground)]",
        className,
      ].join(" ")}
    >
      {children}
    </Tag>
  );
}

/** The chevron banding that edges a rickshaw panel. */
export function Chevron({
  className = "",
  flip = false,
}: {
  className?: string;
  flip?: boolean;
}) {
  return (
    <div
      aria-hidden
      className={`chevron-band h-[11px] w-full ${flip ? "rotate-180" : ""} ${className}`}
    />
  );
}

/** The three bands of the hoarding. */
export type Tone = "ink" | "tin" | "plate";

/**
 * The joint between two bands: one chevron row in the upper band's colour,
 * biting into the lower one. It sits at the top of the lower band, so a
 * section names the band it follows and needs no rule of its own.
 */
export function Seam({ from, to }: { from: Tone; to: Tone }) {
  return (
    <div
      aria-hidden
      // Turned over so the teeth hang from the upper band, points down.
      className="chevron-band h-[11px] w-full rotate-180"
      style={
        {
          "--chev": `var(--color-${from})`,
          backgroundColor: `var(--color-${to})`,
        } as CSSProperties
      }
    />
  );
}
