import type { Metadata } from "next";
import { OptionMock } from "@/components/options/OptionMock";
import { OPTIONS } from "@/components/options/meta";

/** TEMPORARY colour study. See app/options/README.md. */
const option = OPTIONS[0];

export const metadata: Metadata = {
  title: `Option ${option.n}: ${option.name} (temporary) | Finestra`,
  robots: { index: false, follow: false },
};

export default function OptionPage() {
  return <OptionMock opt={option.n} />;
}
