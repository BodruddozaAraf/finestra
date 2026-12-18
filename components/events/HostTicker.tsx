import { HOSTS } from "@/lib/events";

/**
 * The hosts' names running past on the yellow band, in the reviews strip's
 * seamless loop (globals.css, `.marquee`). Decoration: every name is also in
 * the reel or on the wall, so the strip is hidden from assistive tech.
 */
export function HostTicker() {
  const run = [...HOSTS, ...HOSTS];
  return (
    <div
      aria-hidden
      className="marquee field-plate border-y-[3px] border-[var(--hair)] [--marquee-duration:70s]"
    >
      <div className="marquee-viewport">
        <ul className="marquee-track flex w-max py-3 sm:py-4">
          {[0, 1].map((copy) =>
            run.map((host, i) => (
              <li
                key={`${copy}-${i}`}
                className={`${copy ? "marquee-dupe " : ""}banner flex shrink-0 items-center gap-6 pr-6 text-[1.05rem] uppercase leading-none sm:text-[1.35rem]`}
              >
                {host}
                <span className="inline-block h-3 w-3 rotate-45 bg-[var(--color-ink)]" />
              </li>
            )),
          )}
        </ul>
      </div>
    </div>
  );
}
