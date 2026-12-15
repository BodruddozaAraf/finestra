"use client";

import { openSpin } from "./openSpin";

/** A way into Spin & Win, for the sign and the footer. A button, not a link: it
 * opens a dialog rather than going anywhere. */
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
