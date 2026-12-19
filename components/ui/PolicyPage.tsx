import type { ReactNode } from "react";

/**
 * The frame shared by the policy pages: a painted heading, the date the terms
 * were last changed, then plain sections. These pages are read for facts, so
 * they stay in one readable column with no decoration between the sections.
 */
export function PolicyPage({
  title,
  intro,
  updated,
  children,
}: {
  title: string;
  intro: ReactNode;
  /** The date the terms last changed, written out, e.g. "19 December 2026". */
  updated: string;
  children: ReactNode;
}) {
  return (
    <main>
      <div className="px-4 pt-14 pb-16 sm:px-7 sm:pt-20 sm:pb-24">
        <h1 className="banner max-w-[18ch] text-balance text-[2.1rem] leading-[0.95] tracking-[-0.025em] sm:text-[3.2rem]">
          {title}
        </h1>
        <p className="mt-5 max-w-[60ch] text-pretty text-[1.02rem] leading-relaxed sm:text-[1.1rem]">
          {intro}
        </p>
        <p className="mt-3 text-[0.85rem]">Last updated {updated}</p>

        <div className="mt-10 max-w-[68ch] divide-y-[3px] divide-[var(--hair)] border-y-[3px] border-[var(--hair)]">
          {children}
        </div>
      </div>
    </main>
  );
}

/** One section of a policy page. */
export function PolicySection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="py-8">
      <h2 className="banner text-[1.3rem] leading-tight sm:text-[1.6rem]">
        {title}
      </h2>
      <div className="mt-4 space-y-3 text-[1rem] leading-relaxed [&_li]:ml-5 [&_li]:list-disc [&_ul]:space-y-1">
        {children}
      </div>
    </section>
  );
}
