import type { Metadata } from "next";
import { OptionSwitcher } from "@/components/options/OptionSwitcher";
import s from "@/components/options/options.module.css";

/**
 * TEMPORARY. The colour studies at /options are for the owner to compare and
 * pick from; none of them is indexed, linked from the nav, or listed in the
 * sitemap. The whole folder is deleted once an option is chosen.
 *
 * The option switcher bar lives here so it stays put while the pages swap;
 * .switchRoot pads the page down by the bar's height (--switch-h).
 */
export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

export default function OptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={s.switchRoot}>
      <OptionSwitcher />
      {children}
    </div>
  );
}
