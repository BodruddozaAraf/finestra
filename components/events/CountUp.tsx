"use client";

import { useEffect, useRef, useState } from "react";
import { animate, useInView, useReducedMotion } from "motion/react";

/** A number that counts up, two digits wide, the first time it is seen. */
export function CountUp({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true, margin: "-15% 0px" });
  const reduce = useReducedMotion();
  const [n, setN] = useState(to);

  useEffect(() => {
    if (!seen || reduce) return;
    const run = animate(0, to, {
      duration: 1.3,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setN(Math.round(v)),
    });
    return () => run.stop();
  }, [seen, reduce, to]);

  return (
    <span ref={ref} className="tabular-nums">
      {String(n).padStart(2, "0")}
    </span>
  );
}
