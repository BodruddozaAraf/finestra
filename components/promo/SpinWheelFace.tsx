import type { Segment } from "@/lib/spin";

/**
 * The wheel itself: a painted disc in the three plates, ink, yellow and tin,
 * taken in turn so no two neighbours share a colour, every segment held in a
 * 3px ink keyline. Static: the dialog turns it.
 *
 * Segment i spans i·w to (i+1)·w degrees clockwise from the top, the same
 * convention lib/spin.ts lands the pointer by.
 */

const R = 96;

const FILLS = [
  { fill: "var(--color-ink)", text: "var(--color-plate)" },
  { fill: "var(--color-plate)", text: "var(--color-ink)" },
  { fill: "var(--color-tin)", text: "var(--color-ink)" },
];

function point(deg: number, r: number) {
  const rad = (deg * Math.PI) / 180;
  return `${(r * Math.sin(rad)).toFixed(3)} ${(-r * Math.cos(rad)).toFixed(3)}`;
}

export function SpinWheelFace({ segments }: { segments: Segment[] }) {
  const w = 360 / segments.length;
  return (
    <svg viewBox="-100 -100 200 200" className="block h-full w-full" aria-hidden>
      {segments.map((s, i) => {
        const { fill, text } = FILLS[i % FILLS.length];
        const start = i * w;
        const mid = start + w / 2;
        // A prize reads as one large word; a loss as two smaller lines.
        const big = s.lines.length === 1;
        return (
          <g key={s.id}>
            <path
              d={`M0 0 L${point(start, R)} A${R} ${R} 0 0 1 ${point(start + w, R)} Z`}
              // Colours go in style, not attributes: var() is not reliable in
              // SVG presentation attributes across browsers.
              style={{ fill, stroke: "var(--color-ink)" }}
              strokeWidth={3}
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
            {/* Lettering runs along the radius, reading outward from the hub,
                so long words have the segment's length rather than its width. */}
            <g transform={`rotate(${mid}) rotate(-90)`}>
              <text
                x={R - 8}
                textAnchor="end"
                fontSize={big ? 11 : 7}
                style={{
                  fill: text,
                  fontFamily: "var(--font-banner)",
                  textTransform: "uppercase",
                }}
              >
                {s.lines.map((line, j) => (
                  <tspan
                    key={j}
                    x={R - 8}
                    dy={
                      j === 0
                        ? `${big ? 0.36 : 0.36 - (s.lines.length - 1) * 0.55}em`
                        : "1.1em"
                    }
                  >
                    {line}
                  </tspan>
                ))}
              </text>
            </g>
          </g>
        );
      })}
      {/* The hub: the yellow plate's boss, keylined. */}
      <circle
        r={15}
        style={{ fill: "var(--color-plate)", stroke: "var(--color-ink)" }}
        strokeWidth={3}
        vectorEffect="non-scaling-stroke"
      />
      <circle r={4} style={{ fill: "var(--color-ink)" }} />
      <circle
        r={R}
        style={{ fill: "none", stroke: "var(--color-ink)" }}
        strokeWidth={3}
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}
