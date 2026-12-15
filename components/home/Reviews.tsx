import { FacebookLogo } from "@phosphor-icons/react/dist/ssr";
import { Seam } from "@/components/ui/Plate";
import { PlaceholderTag } from "@/components/ui/PlaceholderTag";
import {
  recommendations,
  reviewScreenshots,
  type Recommendation,
} from "@/lib/reviews";
import { ReviewsMarquee } from "./ReviewsMarquee";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

/** Whether the band is drawn at all; the one below it seams to match. */
export const hasReviews =
  reviewScreenshots.length > 0 || recommendations.length > 0;

/**
 * Social proof, in the customers' own words: the chat screenshots the shop
 * keeps in its "Finestra Fam" Instagram highlight, then recommendations left
 * on the Facebook page.
 *
 * Every entry comes from lib/reviews.ts. Until the client sends the real
 * material that file holds only placeholders, which a production build drops;
 * with nothing real to show, this section is not rendered at all rather than
 * standing empty.
 */
export function Reviews() {
  if (!hasReviews) return null;

  return (
    <section
      aria-labelledby="reviews-heading"
      className="tin-band pb-14 sm:pb-20"
    >
      <Seam from="plate" to="tin" />
      <div className="mx-auto max-w-[1400px] px-4 pt-14 sm:px-7 sm:pt-20">
        {/* Two hands on one board, as a banner painter letters it: the block
            display line, then the script line hung under it. */}
        <h2 id="reviews-heading" className="leading-none">
          <span className="banner block text-[1.9rem] tracking-[-0.02em] sm:text-[2.6rem] md:text-[3.1rem]">
            Word from
          </span>
          <span className="hand mt-1 block text-[2.6rem] leading-[0.9] sm:text-[3.4rem] md:text-[4rem]">
            the Finestra Fam
          </span>
        </h2>
        <p className="mt-5 max-w-[50ch] text-[1rem] leading-relaxed">
          What customers sent the shop once their pieces arrived, straight out
          of the inbox, and what they left on the Facebook page.
        </p>
      </div>

      {reviewScreenshots.length > 0 && (
        <ReviewsMarquee shots={reviewScreenshots} />
      )}

      {recommendations.length > 0 && (
        <div className="mx-auto mt-12 max-w-[1400px] px-4 sm:mt-16 sm:px-7">
          <ul className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {recommendations.map((r, i) => (
              <li key={i}>
                <RecommendationPlate recommendation={r} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

/**
 * One recommendation, a yellow plate on the white band with the ink plate out
 * of register behind it: an ink strip across the head names where it was left (yellow mark, white words: the three tones
 * in one strip), then the customer's words, then who said it.
 */
function RecommendationPlate({
  recommendation: r,
}: {
  recommendation: Recommendation;
}) {
  return (
    <figure className="field-plate flex h-full flex-col border-[3px] border-[var(--hair)] shadow-[5px_5px_0_0_var(--color-ink)]">
      <div className="flex items-center gap-2 bg-[var(--color-ink)] px-4 py-3 text-[var(--color-tin)]">
        <FacebookLogo
          size={20}
          weight="fill"
          aria-hidden
          className="shrink-0 text-[var(--color-plate)]"
        />
        <span className="text-[0.82rem] font-semibold leading-none">
          Recommended on Facebook
        </span>
      </div>

      <blockquote className="flex-1 px-5 pt-5 pb-6">
        {/* The painted quote mark: decoration. */}
        <span
          aria-hidden
          className="banner block h-[1.6rem] text-[3rem] leading-none"
        >
          &ldquo;
        </span>
        <p className="mt-2 text-[1.02rem] leading-relaxed">{r.quote}</p>
      </blockquote>

      <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t-[3px] border-[var(--hair)] px-5 py-3">
        <span className="banner text-[0.9rem] leading-tight">{r.name}</span>
        <span className="flex items-center gap-3">
          {r.date && (
            <time
              dateTime={r.date}
              className="text-[0.85rem] tabular-nums opacity-70"
            >
              {dateFormat.format(new Date(`${r.date}T00:00:00Z`))}
            </time>
          )}
          {r.placeholder && <PlaceholderTag />}
        </span>
      </figcaption>
    </figure>
  );
}
