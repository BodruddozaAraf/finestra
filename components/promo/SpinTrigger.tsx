"use client";

import { useCallback, useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { SPIN_OPEN_EVENT } from "./openSpin";

// The dialog and the wheel load on demand: most visitors never open them.
const SpinWheelDialog = dynamic(() => import("./SpinWheelDialog"), {
  ssr: false,
});

/**
 * Holds the Spin & Win dialog, once, in the root layout. The buttons that open
 * it (the sign's and the footer's) are SpinLinks, which call `openSpin()`.
 * Someone who has already spun gets their result, code included.
 */
export function SpinTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener(SPIN_OPEN_EVENT, onOpen);
    return () => window.removeEventListener(SPIN_OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => setOpen(false), []);

  return open ? <SpinWheelDialog onClose={close} /> : null;
}
