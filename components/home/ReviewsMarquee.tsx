"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import { Pause, Play } from "@phosphor-icons/react";
import type { ReviewScreenshot } from "@/lib/reviews";

/** Below this many screenshots a run is padded out with repeats, so a run is
 * always wider than a desktop screen and the loop never shows a gap. */
const MIN_RUN = 8;
/** Seconds each screenshot takes to pass: about the shelf rail's creep. */
const SECONDS_PER_SHOT = 4.6;

/**
 * The customers' own messages, running past as a strip of white tin mounts.
 *
 * The strip is one run of screenshots rendered twice and slid left by exactly
 * one run in CSS, so it loops without a seam. Only the first copy of each
 * screenshot is exposed to assistive tech; the repeats are decoration.
 *
 * It stops whenever someone is looking closely: under a hovering pointer, a
 * finger held on it, keyboard focus inside it, or the Pause button, which
 * stays until pressed again. With reduced motion it never moves: it is a
 * plain row that scrolls by hand, without the repeats. All of that is in
 * globals.css (`.marquee`), so a failed script still leaves a working strip.
 */
export function ReviewsMarquee({ shots }: { shots: ReviewScreenshot[] }) {
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);

  const repeats = Math.max(1, Math.ceil(MIN_RUN / shots.length));
  const run = Array.from({ length: repeats }, () => shots).flat();
  const duration = `${(run.length * SECONDS_PER_SHOT).toFixed(1)}s`;

  function release() {
    setHeld(false);
  }

  return (
    <div
      className="marquee mt-10"
      data-paused={paused || held || undefined}
      style={{ "--marquee-duration": duration } as CSSProperties}
    >
      <div
        role="region"
        aria-label="Messages from customers on Instagram"
        tabIndex={0}
        className="marquee-viewport focus-visible:outline-offset-[-3px]"
        onPointerDown={(e) => {
          if (e.pointerType === "touch") setHeld(true);
        }}
        onPointerUp={release}
        onPointerCancel={release}
        onPointerLeave={release}
      >
        <ul className="marquee-track flex w-max">
          {[0, 1].map((copy) =>
            run.map((shot, i) => {
              // The first appearance of each screenshot is the real one; every
              // repeat after it is there only to keep the loop seamless.
              const repeat = copy > 0 || i >= shots.length;
              return (
                <li
                  key={`${copy}-${i}`}
                  aria-hidden={repeat || undefined}
                  className={`${repeat ? "marquee-dupe " : ""}w-[44vw] max-w-[210px] shrink-0 py-2 pr-5 sm:w-[220px] sm:max-w-none`}
                >
                  <figure className="tin-plate border-[3px] border-[var(--hair)] shadow-[5px_5px_0_0_var(--reg)]">
                    <Image
                      src={shot.src}
                      alt={repeat ? "" : shot.alt}
                      width={shot.width}
                      height={shot.height}
                      draggable={false}
                      sizes="(max-width: 640px) 44vw, 220px"
                      className="block h-auto w-full select-none"
                    />
                  </figure>
                </li>
              );
            }),
          )}
        </ul>
      </div>

      <div className="mx-auto mt-4 flex max-w-[1400px] justify-end px-4 sm:px-7 motion-reduce:hidden">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="banner flex items-center gap-2 border-[3px] border-[var(--hair)] px-3 py-2 text-[0.72rem] uppercase leading-none text-[var(--ink)]"
        >
          {paused ? (
            <Play size={14} weight="fill" aria-hidden />
          ) : (
            <Pause size={14} weight="fill" aria-hidden />
          )}
          {paused ? "Play" : "Pause"}
        </button>
      </div>
    </div>
  );
}
