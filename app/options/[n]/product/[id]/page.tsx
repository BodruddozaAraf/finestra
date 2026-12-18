import { notFound } from "next/navigation";
import { WindowProduct } from "@/components/options/window/Window";
import { TagProduct } from "@/components/options/tag/Tag";
import { MangaProduct } from "@/components/options/manga/Manga";
import { MatchboxProduct } from "@/components/options/matchbox/Matchbox";
import { LoadoutProduct } from "@/components/options/loadout/Loadout";
import { IndexProduct } from "@/components/options/index-list/IndexList";
import { MessageProduct } from "@/components/options/message/Message";
import { LiveProduct } from "@/components/options/live/Live";
import { alongside } from "@/lib/catalogue";
import { getCatalogue } from "@/lib/sanity";

const PAGES = {
  "1": WindowProduct,
  "2": TagProduct,
  "3": MangaProduct,
  "4": MatchboxProduct,
  "5": LoadoutProduct,
  "6": IndexProduct,
  "7": MessageProduct,
  "8": LiveProduct,
};

export async function generateStaticParams() {
  const { products } = await getCatalogue();
  return Object.keys(PAGES).flatMap((n) =>
    products.map((p) => ({ n, id: p.id })),
  );
}

export default async function OptionProduct(
  props: PageProps<"/options/[n]/product/[id]">,
) {
  const { n, id } = await props.params;
  const Page = PAGES[n as keyof typeof PAGES];
  const { products } = await getCatalogue();
  const product = products.find((p) => p.id === id);
  if (!Page || !product) notFound();
  return (
    <Page
      key={id}
      product={product}
      rest={alongside(product, products, 4)}
      products={products}
    />
  );
}
