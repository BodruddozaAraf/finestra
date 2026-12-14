"use client";

import { openSpin } from "./openSpin";

/**
 * A plain way into Spin & Win for the footer, so a visitor who put the badge
 * away (or never noticed it) can still find the wheel. A button, not a link:
 * it opens a dialog rather than going anywhere.
 */
export function SpinLink({ className = "" }: { className?: string }) {
  return (
    <button
      type="button"
      onClick={openSpin}
      aria-haspopup="dialog"
      className={className}
    >
      Spin &amp; Win
    </button>
  );
}
