"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
} from "motion/react";
import type { Stall } from "@/lib/events";

const HOLD_MS = 4200;

/**
 * The stalls one after another in a fixed frame, each drifting slowly closer
 * while it holds. It runs only while on screen, and not at all with reduced
 * motion, where the first stall simply stays.
 */
export function StallSlideshow({ stalls }: { stalls: Stall[] }) {
  const frame = useRef<HTMLDivElement>(null);
  const visible = useInView(frame, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);

  useEffect(() => {
    if (!visible || reduce) return;
    const t = setInterval(() => setI((n) => (n + 1) % stalls.length), HOLD_MS);
    return () => clearInterval(t);
  }, [visible, reduce, stalls.length]);

  const s = stalls[i];

  return (
    <div ref={frame} className="relative h-full min-h-[300px] overflow-hidden bg-[var(--color-ink)]">
      <AnimatePresence initial={false}>
        <motion.div
          key={s.src}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.12 }}
          animate={{ opacity: 1, scale: 1.02 }}
          exit={{ opacity: 0 }}
          transition={{
            opacity: { duration: 0.9 },
            scale: { duration: HOLD_MS / 1000 + 1, ease: "linear" },
          }}
        >
          <Image
            src={s.src}
            alt={s.alt}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 sm:bottom-6 sm:left-6 sm:right-6">
        <p
          aria-live="polite"
          className="tin-plate banner border-[3px] border-[var(--color-ink)] px-3 py-2 text-[0.8rem] uppercase leading-tight shadow-[4px_4px_0_0_var(--color-plate)]"
        >
          {s.place}
        </p>
        <div aria-hidden className="flex gap-1.5">
          {stalls.map((x, n) => (
            <span
              key={x.src}
              className={`h-2.5 border-2 border-[var(--color-ink)] transition-[width,background-color] duration-500 ${
                n === i ? "w-7 bg-[var(--color-plate)]" : "w-2.5 bg-[var(--color-tin)]"
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
