/**
 * Shown the instant the shop is opened (Shop the shelf, the nav's Shop, a
 * category link), while the catalogue is fetched from Sanity, so the click
 * never looks like it did nothing. Next swaps the real page in when it is ready.
 *
 * A black ring with a yellow arc turning, the brand's two colours. With
 * reduced motion it holds still and only the words say it is loading.
 */
export default function ProductsLoading() {
  return (
    <main
      role="status"
      aria-live="polite"
      className="flex min-h-[70vh] flex-col items-center justify-center gap-5 px-4"
    >
      <span
        aria-hidden
        className="block size-14 animate-spin rounded-full border-[5px] border-[var(--color-ink)] border-t-[var(--color-plate)] motion-reduce:animate-none"
      />
      <p className="banner text-[1.1rem] tracking-[-0.01em] sm:text-[1.3rem]">
        Stocking the shelf…
      </p>
    </main>
  );
}
