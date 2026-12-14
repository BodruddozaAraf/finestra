import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import type { Milestone } from "@/lib/journey";

/**
 * The route, stop by stop: the route board above it run vertically and in
 * full. A white thread (running-text tone, so the yellow stops sit on it as
 * the marks rather than being lost in it) carries painted yellow stops; the year is the marker,
 * lettered large. On phones the year sits over its stop; from md it moves
 * into a column of its own on the left, the way a banner painter sets a date
 * against a panel.
 *
 * The stop the visitor is standing at (the website) is a yellow field panel.
 * The last stop's thread runs on dashed, because the route has not finished.
 */
export function Timeline({ stops }: { stops: Milestone[] }) {
  return (
    <ol className="mt-12">
      {stops.map((stop, i) => {
        const last = i === stops.length - 1;
        return (
          <li
            key={`${stop.when}-${stop.title}`}
            className="grid grid-cols-[2.25rem_1fr] gap-x-4 md:grid-cols-[11rem_3.5rem_1fr] md:gap-x-6"
          >
            {/* The thread and the stop. */}
            <div
              aria-hidden
              className="relative col-start-1 row-span-2 row-start-1 md:col-start-2 md:row-span-1"
            >
              <span
                className={[
                  "absolute left-1/2 top-[10px] -translate-x-1/2",
                  last
                    ? "h-16 border-l-[3px] border-dashed border-[var(--text)]"
                    : "bottom-[-10px] w-[3px] bg-[var(--text)]",
                ].join(" ")}
              />
              <span className="relative mx-auto mt-[4px] block h-[19px] w-[19px] border-[3px] border-[var(--color-ink)] bg-[var(--color-plate)] md:mt-[8px] md:h-[23px] md:w-[23px]" />
            </div>

            <p className="banner col-start-2 row-start-1 text-[1.6rem] leading-none text-[var(--ink)] sm:text-[2rem] md:col-start-1 md:text-right md:text-[2.3rem]">
              {stop.when}
            </p>

            {/* The offset plate is read from the page's scope, out here,
                because inside the field every token is the field's own. */}
            <div
              className={[
                "col-start-2 row-start-2 mt-3 mb-12 self-start md:col-start-3 md:row-start-1 md:mt-0 md:mb-16",
                stop.current ? "shadow-[5px_5px_0_0_var(--reg)]" : "",
              ].join(" ")}
            >
              <div
                className={
                  stop.current
                    ? "field-plate border-[3px] border-[var(--hair)] px-5 py-5 sm:px-6"
                    : ""
                }
              >
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                  <h3 className="banner text-[1.1rem] leading-tight sm:text-[1.3rem]">
                    {stop.title}
                  </h3>
                  {stop.placeholder && <PlaceholderTag />}
                </div>
                <p className="mt-2 max-w-[52ch] text-[1rem] leading-relaxed">
                  {stop.body}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
