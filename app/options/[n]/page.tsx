import { notFound } from "next/navigation";
import { WindowHome } from "@/components/options/window/Window";
import { TagHome } from "@/components/options/tag/Tag";
import { MangaHome } from "@/components/options/manga/Manga";
import { MatchboxHome } from "@/components/options/matchbox/Matchbox";
import { LoadoutHome } from "@/components/options/loadout/Loadout";
import { IndexHome } from "@/components/options/index-list/IndexList";
import { MessageHome } from "@/components/options/message/Message";
import { LiveHome } from "@/components/options/live/Live";
import { shelfOrder } from "@/components/options/order";
import { getCatalogue } from "@/lib/sanity";

const HOMES = {
  "1": WindowHome,
  "2": TagHome,
  "3": MangaHome,
  "4": MatchboxHome,
  "5": LoadoutHome,
  "6": IndexHome,
  "7": MessageHome,
  "8": LiveHome,
};

export const generateStaticParams = () =>
  Object.keys(HOMES).map((n) => ({ n }));

export default async function OptionHome(props: PageProps<"/options/[n]">) {
  const { n } = await props.params;
  const Home = HOMES[n as keyof typeof HOMES];
  if (!Home) notFound();
  const { products } = await getCatalogue();
  return <Home products={shelfOrder(products)} />;
}
