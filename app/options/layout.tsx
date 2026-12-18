import type { Metadata } from "next";
import { OptionSwitcher } from "@/components/options/OptionSwitcher";
import s from "@/components/options/switcher.module.css";

/**
 * TEMPORARY. The 60/20/10 studies, for the client to pick from. Not indexed,
 * not linked from the site, not in the sitemap. See components/options/meta.ts.
 */
export const metadata: Metadata = {
  title: "Design options | Finestra",
  robots: { index: false, follow: false },
};

export default function OptionsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className={s.root}>
      <OptionSwitcher />
      {children}
    </div>
  );
}
