import { reviewScreenshots } from "@/lib/reviews";
import { ReviewsMarquee } from "./ReviewsMarquee";

/**
 * Social proof, in the customers' own words: the chat screenshots the shop
 * keeps in its "Finestra Fam" Instagram highlight. The last part of the Why
 * Finestra section.
 *
 * Every entry comes from lib/reviews.ts. Until the client sends the real
 * material that file holds only placeholders, which a production build drops;
 * with nothing real to show, nothing is rendered at all rather than an empty
 * strip.
 */
export function Reviews() {
  if (reviewScreenshots.length === 0) return null;

  return (
    <div className="border-b-[3px] border-[var(--hair)] pb-14 sm:pb-20">
      <div className="px-4 pt-14 text-center sm:px-7 sm:pt-20">
        {/* Two hands on one board, as a banner painter letters it: the block
            display line, then the script line hung under it. */}
        <h3 className="leading-none">
          <span className="banner block text-[1.9rem] tracking-[-0.02em] sm:text-[2.6rem] md:text-[3.1rem]">
            Word from
          </span>
          <span className="hand mt-1 block text-[2.6rem] leading-[0.9] sm:text-[3.4rem] md:text-[4rem]">
            the Finestra Fam
          </span>
        </h3>
        <p className="mx-auto mt-5 max-w-[50ch] text-balance text-[1rem] leading-relaxed">
          What customers sent the shop once their pieces arrived, straight out
          of the inbox.
        </p>
      </div>
      <ReviewsMarquee shots={reviewScreenshots} />
    </div>
  );
}
