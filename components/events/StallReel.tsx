"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { Stall } from "@/lib/events";
import { useMedia } from "./useMedia";

/** The sign's height from sm up; the reel pins just under it. */
const SIGN = 68;

/**
 * The stalls as a reel. From md up, with motion allowed, the section pins
 * under the sign and scrolling down runs the reel sideways, a yellow bar
 * keeping count. On phones, and with reduced motion, it is a row that swipes
 * and snaps, so nothing depends on the scroll trick.
 */
export function StallReel({ stalls }: { stalls: Stall[] }) {
  const reduce = useReducedMotion();
  const wide = useMedia("(min-width: 768px)");
  const pin = wide && !reduce;

  const section = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const [run, setRun] = useState(0);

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
            : "py-2"
        }
        style={pin ? { top: SIGN, height: `calc(100svh - ${SIGN}px)` } : undefined}
      >
        <motion.ul
          ref={track}
          style={pin ? { x } : undefined}
          className={
            pin
              ? "flex w-max items-end gap-14 px-7 lg:gap-20"
              : "flex snap-x snap-mandatory items-end gap-6 overflow-x-auto px-4 pb-6 [scrollbar-width:none] sm:px-7"
          }
        >
          <li className="flex w-[78vw] max-w-[440px] shrink-0 snap-start flex-col justify-end self-stretch pb-14 md:w-[400px]">
            <p className="banner text-[0.85rem] uppercase">The stalls</p>
            <h3 className="banner mt-3 text-[2.6rem] leading-[0.92] tracking-[-0.025em] sm:text-[3.6rem]">
              Tables, banners and a lot of yellow
            </h3>
            <p className="mt-5 max-w-[34ch] text-[1.02rem] leading-relaxed">
              Campus fairs and club nights, most of them shared with our stall
              partner Nefarious, a watch brand.
            </p>
            <p className="banner mt-7 text-[0.8rem] uppercase">
              {pin ? "Keep scrolling" : "Swipe along"}
              <span aria-hidden> &rarr;</span>
            </p>
          </li>

          {stalls.map((s, i) => (
            <li key={s.src} className="shrink-0 snap-center">
              <figure>
                <div className="flex items-end justify-between gap-6">
                  <span
                    aria-hidden
                    className="banner text-[3.4rem] leading-[0.8] tracking-[-0.03em] text-transparent [-webkit-text-stroke:2px_var(--color-ink)] sm:text-[5rem] md:text-[6.5rem]"
                  >
                    {s.code}
                  </span>
                  <span className="banner pb-1 text-[0.85rem] tabular-nums">
                    {String(i + 1).padStart(2, "0")} / {String(stalls.length).padStart(2, "0")}
                  </span>
                </div>
                <div
                  className="relative mt-3 h-[min(62vw,340px)] border-[3px] border-[var(--color-ink)] shadow-[8px_8px_0_0_var(--color-plate)] md:h-[min(52svh,560px)]"
                  style={{ aspectRatio: `${s.width} / ${s.height}` }}
                >
                  <Image
                    src={s.src}
                    alt={s.alt}
                    fill
                    sizes="(min-width: 768px) 60vw, 90vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="mt-5">
                  <span className="banner block text-[1.05rem] leading-tight sm:text-[1.25rem]">
                    {s.place}
                  </span>
                  <span className="mt-1 block leading-snug">{s.note}</span>
                </figcaption>
              </figure>
            </li>
          ))}
          <li aria-hidden className="w-px shrink-0" />
        </motion.ul>

        {pin && (
          <div className="mx-7 mt-10 h-[11px] border-[3px] border-[var(--color-ink)]">
            <motion.div
              className="h-full origin-left bg-[var(--color-plate)]"
              style={{ scaleX: eased }}
            />
          </div>
        )}
      </div>
    </div>
  );
}
