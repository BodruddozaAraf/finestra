"use client";

import { useEffect, useState } from "react";
import { useReducedMotion } from "motion/react";

/** `row` is the person's row in the tree, 0 for the founder. */
export type RosterEntry = { id: string; name: string; role: string; row: number };

/**
 * The left-hand column of the team section on desktop: the heading, a line,
 * and the five people as a numbered roster. It stays pinned beside the tree
 * while the tree scrolls past, lighting up the row of the tree in view (both people of a pair together), with a yellow
 * bar filling down the roster as you go. A name jumps to its place in the
 * tree.
 *
 * Below lg only the heading shows, centred over the tree.
 */
export function TeamRoster({ entries }: { entries: RosterEntry[] }) {
  const reduce = useReducedMotion();
  const [activeRow, setActiveRow] = useState(0);

  useEffect(() => {
    let raf = 0;
    function measure() {
      raf = 0;
      // The furthest row down whose top has come up past 60% of the screen:
      // a row takes over as it arrives and holds until the next one does, and
      // the last row stays lit to the end of the section.
      const line = window.innerHeight * 0.6;
      let best = entries[0]?.row ?? 0;
      for (const e of entries) {
        const el = document.getElementById(e.id);
        if (el && el.getBoundingClientRect().top < line) best = Math.max(best, e.row);
      }
      setActiveRow(best);
    }
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [entries]);

  // The bar runs down to the last person of the row in view.
  let last = 0;
  entries.forEach((e, i) => {
    if (e.row === activeRow) last = i;
  });
  const fill = entries.length > 1 ? last / (entries.length - 1) : 1;

  return (
    <div className="lg:sticky lg:top-[calc(68px+2.5rem)] lg:self-start">
      <h2
        id="team-heading"
        className="banner text-center text-[1.9rem] leading-none tracking-[-0.02em] sm:text-[2.6rem] lg:text-left lg:text-[3.4rem]"
      >
        The team
      </h2>
      <p className="mt-5 hidden max-w-[30ch] text-[1.02rem] leading-relaxed lg:block">
        {entries.length} people behind one shelf: who started it, who runs it,
        and who keeps it moving.
      </p>

      <ol className="relative mt-9 hidden border-l-[3px] border-[var(--color-ink)] lg:block">
        {/* The bar fills down the roster as the tree goes by. */}
        <span
          aria-hidden
          className="absolute -left-[3px] top-0 w-[3px] origin-top bg-[var(--color-plate)] transition-[height] duration-500 ease-out"
          style={{ height: `${fill * 100}%` }}
        />
        {entries.map((e, i) => {
          const on = e.row === activeRow;
          return (
            <li key={e.id} className="relative">
              <a
                href={`#${e.id}`}
                aria-current={on || undefined}
                onClick={(ev) => {
                  ev.preventDefault();
                  document
                    .getElementById(e.id)
                    ?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "center" });
                }}
                className={`ml-4 grid grid-cols-[2.6rem_1fr] items-baseline gap-x-2 border-[3px] px-3 py-2.5 transition-[background-color,border-color,box-shadow,transform] duration-300 ${
                  on
                    ? "translate-x-1 border-[var(--color-ink)] bg-[var(--color-plate)] shadow-[4px_4px_0_0_var(--color-ink)]"
                    : "border-transparent hover:border-[var(--color-ink)]"
                }`}
              >
                <span className="banner text-[1.15rem] leading-none">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="banner block text-[0.98rem] leading-tight">{e.name}</span>
                  <span className="mt-0.5 block text-[0.85rem] font-semibold leading-snug">
                    {e.role}
                  </span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
