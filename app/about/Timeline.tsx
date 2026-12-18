"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { useMedia } from "@/components/events/useMedia";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import type { Milestone } from "@/lib/journey";

/** The sign's height from sm up; the route pins just under it. */
const SIGN = 68;

/**
 * The route so far, stop by stop. An ink thread carries painted stops; the
 * year is the marker, lettered large.
 *
 * Below lg the route runs down the page: the thread on the left, the year
 * over its stop, the words beneath.
 *
 * From lg it runs across, one roomy column a stop, centred. With motion
 * allowed the section pins under the sign and scrolling down drives the
 * route sideways, like the stall reel: each stop arrives in the middle of the
 * screen, its stop paints yellow, and a yellow bar fills the thread behind it.
 * With reduced motion it is a row that scrolls sideways instead.
 *
 * The stop the visitor is standing at (the website) is a yellow field panel.
 * The last stop's thread runs on dashed, because the route has not finished.
 */
export function Timeline({ stops }: { stops: Milestone[] }) {
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 1024px)");
  const pin = wide && !reduce;
  const n = stops.length;

  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLOListElement>(null);
  const [run, setRun] = useState(0);
  const [active, setActive] = useState(n - 1);

  useEffect(() => {
    const el = track.current;
    if (!el || !pin) return;
    const measure = () =>
      setRun(Math.max(0, el.scrollWidth - document.documentElement.clientWidth));
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    window.addEventListener("resize", measure);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [pin]);

  const { scrollYProgress } = useScroll({
    target: section,
    offset: [`start ${SIGN}px`, "end end"],
  });
  const eased = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.4 });
  const x = useTransform(eased, (p) => -p * run);

  // The track is padded so the first stop starts in the middle of the screen
  // and the last one ends there: progress p puts stop p × (n − 1) in the middle.
  useMotionValueEvent(eased, "change", (p) => {
    if (pin) setActive(Math.round(p * (n - 1)));
  });
  const reached = (i: number) => !pin || i <= active;

  return (
    <div
      ref={section}
      className="relative"
      style={pin ? { height: `calc(${run}px + 100svh - ${SIGN}px)` } : undefined}
    >
      <div
        className={
          pin
            ? "sticky flex flex-col justify-center overflow-hidden"
            : "max-w-[1156px] px-4 py-14 sm:px-7 sm:py-20 lg:max-w-none"
        }
        style={pin ? { top: SIGN, height: `calc(100svh - ${SIGN}px)` } : undefined}
      >
        <h2
          id="route-heading"
          className="banner text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem] lg:text-center lg:text-[3rem]"
        >
          The route so far
        </h2>

        <div
          className={
            pin
              ? "mt-12"
              : "mt-12 lg:-mx-7 lg:overflow-x-auto lg:[scrollbar-width:thin]"
          }
        >
          <motion.ol
            ref={track}
            style={pin ? { x } : undefined}
            className="relative lg:flex lg:w-max lg:px-[calc(50vw-10rem)]"
          >
            {/* The yellow bar filling the thread, first stop to last. */}
            {pin && (
              <motion.span
                aria-hidden
                style={{ scaleX: eased, width: `${(n - 1) * 20}rem` }}
                className="absolute left-[50vw] top-[calc(6.75rem+6px)] z-[1] h-[11px] origin-left border-[3px] border-[var(--color-ink)] bg-[var(--color-plate)]"
              />
            )}

            {stops.map((stop, i) => (
              <Stop
                key={`${stop.when}-${stop.title}`}
                stop={stop}
                first={i === 0}
                last={i === n - 1}
                reached={reached(i)}
                here={pin && i === active}
              />
            ))}
          </motion.ol>
        </div>
      </div>
    </div>
  );
}

function Stop({
  stop,
  first,
  last,
  reached,
  here,
}: {
  stop: Milestone;
  first: boolean;
  last: boolean;
  reached: boolean;
  here: boolean;
}) {
  return (
    <li className="grid grid-cols-[2.25rem_1fr] gap-x-4 md:grid-cols-[11rem_3.5rem_1fr] md:gap-x-6 lg:flex lg:w-[20rem] lg:shrink-0 lg:flex-col lg:gap-0 lg:text-center">
      {/* The thread and the stop. Across, each column carries the thread
          from its edge to the next column's, starting and ending at the
          first and last stops. */}
      <div
        aria-hidden
        className="relative col-start-1 row-span-2 row-start-1 md:col-start-2 md:row-span-1 lg:order-2 lg:mt-5 lg:h-[23px]"
      >
        {last ? (
          <>
            <span className="absolute left-1/2 top-[10px] h-16 -translate-x-1/2 border-l-[3px] border-dashed border-[var(--text)] lg:hidden" />
            <span className="absolute right-1/2 top-[10px] hidden h-[3px] w-1/2 bg-[var(--text)] lg:block" />
            <span className="absolute left-1/2 top-[10px] hidden w-28 border-t-[3px] border-dashed border-[var(--text)] lg:block" />
          </>
        ) : (
          <span
            className={[
              "absolute left-1/2 top-[10px] bottom-[-10px] w-[3px] -translate-x-1/2 bg-[var(--text)]",
              "lg:bottom-auto lg:h-[3px] lg:translate-x-0",
              first ? "lg:left-1/2 lg:w-1/2" : "lg:left-0 lg:w-full",
            ].join(" ")}
          />
        )}
        <span
          className={[
            "relative z-[2] mx-auto mt-[4px] block h-[19px] w-[19px] border-[3px] border-[var(--color-ink)] transition-[transform,background-color] duration-300 md:mt-[8px] md:h-[23px] md:w-[23px] lg:mt-0",
            reached ? "bg-[var(--color-plate)]" : "bg-[var(--color-tin)]",
            here ? "lg:scale-[1.35]" : "",
          ].join(" ")}
        />
      </div>

      <p className="banner col-start-2 row-start-1 text-[1.6rem] leading-none text-[var(--ink)] sm:text-[2rem] md:col-start-1 md:text-right md:text-[2.3rem] lg:order-1 lg:flex lg:h-[5.5rem] lg:items-end lg:justify-center lg:text-center lg:text-[2.6rem] lg:leading-[1.05]">
        {stop.when}
      </p>

      {/* The offset plate is read from the page's scope, out here,
          because inside the field every token is the field's own. */}
      <div
        className={[
          "col-start-2 row-start-2 mt-3 mb-12 self-start transition-[opacity,transform] duration-500 md:col-start-3 md:row-start-1 md:mt-0 md:mb-16",
          "lg:order-3 lg:mx-6 lg:mt-7 lg:mb-2 lg:self-stretch",
          reached ? "" : "lg:translate-y-6 lg:opacity-0",
          stop.current ? "shadow-[5px_5px_0_0_var(--color-ink)]" : "",
        ].join(" ")}
      >
        <div
          className={
            stop.current
              ? "field-plate border-[3px] border-[var(--hair)] px-5 py-5 sm:px-6"
              : ""
          }
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 lg:justify-center">
            <h3 className="banner text-[1.1rem] leading-tight sm:text-[1.3rem] lg:w-full lg:text-balance">
              {stop.title}
            </h3>
            {stop.soon && (
              <span className="banner rounded-full bg-[var(--color-ink)] px-3 py-1.5 text-[0.68rem] uppercase leading-none text-[var(--color-tin)]">
                {stop.soon}
              </span>
            )}
            {stop.placeholder && <PlaceholderTag />}
          </div>
          <p className="mt-2 max-w-[52ch] text-[1rem] leading-relaxed lg:mx-auto lg:mt-3 lg:text-balance">
            {stop.body}
          </p>
        </div>
      </div>
    </li>
  );
}
