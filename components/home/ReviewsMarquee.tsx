"use client";

import Image from "next/image";
import { useRef } from "react";
import { useCreepRail } from "@/components/ui/useCreepRail";
import type { ReviewScreenshot } from "@/lib/reviews";

/**
 * The customers' own messages, running past as a strip of white tin mounts.
 *
 * It moves exactly like the shelf rail above it (useCreepRail): creeping
 * right to left on its own, looping without a seam, and held still while a
 * mouse drags it or a finger swipes it. Only the middle run is exposed to
 * assistive tech; the repeats either side are there for the loop.
 */
export function ReviewsMarquee({ shots }: { shots: ReviewScreenshot[] }) {
  const railRef = useRef<HTMLUListElement>(null);
  const copies = useCreepRail(railRef, shots.length);

  return (
    <ul
      ref={railRef}
      aria-label="Messages from customers on Instagram"
      className={`mt-10 flex gap-5 overflow-x-auto px-4 pb-4 pt-2 select-none [-webkit-touch-callout:none] [scrollbar-width:none] sm:px-7 ${copies > 1 ? "cursor-grab active:cursor-grabbing" : ""}`}
    >
      {Array.from({ length: copies }, () => shots).flat().map((shot, i) => {
        const run = Math.floor(i / shots.length);
        const dupe = copies > 1 && run !== 1;
        return (
          <li
            key={`${shot.src}-${run}`}
            aria-hidden={dupe || undefined}
            className="w-[44vw] max-w-[210px] shrink-0 sm:w-[220px] sm:max-w-none"
          >
            <figure className="tin-plate border-[3px] border-[var(--hair)] shadow-[5px_5px_0_0_var(--reg)]">
              <Image
                src={shot.src}
                alt={dupe ? "" : shot.alt}
                width={shot.width}
                height={shot.height}
                draggable={false}
                sizes="(max-width: 640px) 44vw, 220px"
                className="block h-auto w-full select-none"
              />
            </figure>
          </li>
        );
      })}
    </ul>
  );
}
