"use client";

import { useEffect, useState, type RefObject } from "react";

/** Creep speed, in pixels per second. Fast enough to read as motion, still
 * short of a marquee. */
const CREEP_SPEED = 50;
/** How long the rail sits still after a hold is released before it starts
 * creeping again. Short — this rail never really stops. */
const RESUME_DELAY = 500;
/** Pointer travel, in pixels, before a hold counts as a drag rather than a
 * tap through to the product page. */
const DRAG_THRESHOLD = 6;

/**
 * The creeping, draggable loop behind the shelf rail, shared by every strip
 * that should move the same way (the homepage product rows and the Finestra
 * Fam reviews).
 *
 * Give it the scrolling list and how many real items one run holds; render
 * the items `copies` times back to back and treat run 1 (the middle one) as
 * the real one, the rest as aria-hidden repeats. The list creeps right to
 * left on its own, loops without a seam, and holds still while a mouse drags
 * it or a finger swipes it, starting again shortly after release. A run that
 * fits on screen gets one copy and stands still; reduced motion never creeps.
 */
export function useCreepRail(
  rail: RefObject<HTMLElement | null>,
  count: number,
) {
  // How many back-to-back runs of the shelf are in the markup. Three is the
  // floor for a loop — the rail rests in the middle one, so there's a full
  // run of room to pan either way before a wrap. A screen wider than one run
  // needs more. A shelf that fits on the screen in one run gets exactly one,
  // standing still: looping it would only show the same few plates on repeat.
  const [copies, setCopies] = useState(3);

  useEffect(() => {
    const el = rail.current;
    if (!el || count === 0) return;

    function measure() {
      const items = el!.children as HTMLCollectionOf<HTMLElement>;
      const style = getComputedStyle(el!);
      // One run, measured off the first run's last plate so it works with a
      // single copy as well as several.
      const last = items[count - 1];
      const period =
        last.offsetLeft +
        last.offsetWidth +
        parseFloat(style.columnGap) -
        items[0].offsetLeft;
      const room =
        el!.clientWidth -
        parseFloat(style.paddingLeft) -
        parseFloat(style.paddingRight);
      if (period <= 0) return;
      setCopies(
        period <= room ? 1 : Math.max(3, 2 + Math.ceil(el!.clientWidth / period)),
      );
    }
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [rail, count]);

  useEffect(() => {
    const el = rail.current;
    if (!el || count === 0 || copies === 1) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let last = 0;
    let holding = false;
    let touching = false;
    let resumeTimer: ReturnType<typeof setTimeout> | undefined;

    // One run of the shelf: from the first plate to its first repeat. Not
    // scrollWidth / copies — that would fold the rail's side padding into
    // the step and the wrap would visibly jump by the difference.
    function period() {
      const items = el!.children as HTMLCollectionOf<HTMLElement>;
      // Missing for the frame between dropping to a single run and this
      // effect being cleaned up; normalize leaves the position alone then.
      const repeat = items[count];
      return repeat ? repeat.offsetLeft - items[0].offsetLeft : 0;
    }

    // Keep the position inside the middle run, [P, 2P). Every run looks the
    // same, so moving by a whole P is invisible.
    function normalize(target: number) {
      const p = period();
      if (p <= 0) return target;
      const wrapped = (target - p) % p;
      return p + (wrapped < 0 ? wrapped + p : wrapped);
    }

    // The creep's position is kept here, not read back from scrollLeft each
    // frame: some browsers round scrollLeft to whole pixels, and at 120Hz a
    // sub-pixel step would round away to nothing every frame.
    let pos = normalize(el.scrollLeft);
    el.scrollLeft = pos;

    function tick(now: number) {
      const dt = now - last;
      last = now;
      if (!holding) {
        pos = normalize(pos + (CREEP_SPEED * dt) / 1000);
        el!.scrollLeft = pos;
      }
      raf = requestAnimationFrame(tick);
    }

    function hold() {
      holding = true;
      clearTimeout(resumeTimer);
    }

    function release() {
      clearTimeout(resumeTimer);
      resumeTimer = setTimeout(() => {
        holding = false;
        pos = normalize(el!.scrollLeft);
        last = performance.now();
      }, RESUME_DELAY);
    }

    // ---- touch: the phone's own scroll does the panning ----
    // A hand-rolled drag on touch loses to the platform: a press that
    // lingers on a plate turns into iOS's link preview or Android's context
    // menu, which cancels the pointer stream mid-drag. Native horizontal
    // scrolling has none of that and brings momentum with it, so on touch
    // the rail only steps aside — it holds still from the first finger until
    // the fling has settled.
    function onTouchStart() {
      touching = true;
      hold();
    }

    function onTouchEnd() {
      touching = false;
      release();
    }

    // Momentum keeps scrolling after the finger lifts; every frame of it
    // pushes the resume back, so the creep picks up from where it landed.
    function onScroll() {
      if (holding && !touching && pointerId === null) release();
    }

    function suppressMenuWhileTouching(e: Event) {
      if (touching) e.preventDefault();
    }

    // ---- mouse: press, drag, release ----
    let pointerId: number | null = null;
    let startX = 0;
    let startScrollLeft = 0;
    let dragged = false;

    function onPointerDown(e: PointerEvent) {
      if (e.pointerType === "touch") return;
      pointerId = e.pointerId;
      startX = e.clientX;
      startScrollLeft = el!.scrollLeft;
      dragged = false;
      hold();
    }

    function onPointerMove(e: PointerEvent) {
      if (pointerId === null || e.pointerId !== pointerId) return;
      const dx = e.clientX - startX;
      if (!dragged && Math.abs(dx) > DRAG_THRESHOLD) {
        dragged = true;
        // Capture only once it's a drag: captured from the press, the
        // release lands on the rail rather than the plate, and a plain
        // click never reaches the product link.
        try {
          el!.setPointerCapture(e.pointerId);
        } catch {
          /* no active pointer to capture — the drag still tracks via the
             regular pointermove/pointerup listeners below */
        }
      }
      if (dragged) {
        e.preventDefault();
        const target = normalize(startScrollLeft - dx);
        // A wrap mid-drag moves the scroll position by a whole run; carry
        // the anchor with it so the next move doesn't jump back.
        startScrollLeft = target + dx;
        el!.scrollLeft = target;
      }
    }

    function endHold(e: PointerEvent) {
      if (pointerId === null || e.pointerId !== pointerId) return;
      pointerId = null;
      release();
    }

    // A drag that ended past the tap threshold shouldn't also fire the
    // product link's click — the release is a scroll gesture, not a tap.
    function suppressClickAfterDrag(e: MouseEvent) {
      if (dragged) {
        e.preventDefault();
        e.stopPropagation();
        dragged = false;
      }
    }

    el.addEventListener("touchstart", onTouchStart, { passive: true });
    el.addEventListener("touchend", onTouchEnd);
    el.addEventListener("touchcancel", onTouchEnd);
    el.addEventListener("scroll", onScroll, { passive: true });
    el.addEventListener("contextmenu", suppressMenuWhileTouching);
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("pointermove", onPointerMove);
    el.addEventListener("pointerup", endHold);
    el.addEventListener("pointercancel", endHold);
    el.addEventListener("click", suppressClickAfterDrag, true);

    last = performance.now();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(resumeTimer);
      el.removeEventListener("touchstart", onTouchStart);
      el.removeEventListener("touchend", onTouchEnd);
      el.removeEventListener("touchcancel", onTouchEnd);
      el.removeEventListener("scroll", onScroll);
      el.removeEventListener("contextmenu", suppressMenuWhileTouching);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("pointermove", onPointerMove);
      el.removeEventListener("pointerup", endHold);
      el.removeEventListener("pointercancel", endHold);
      el.removeEventListener("click", suppressClickAfterDrag, true);
    };
  }, [rail, count, copies]);

  return copies;
}
