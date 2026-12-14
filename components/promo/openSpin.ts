/**
 * Opens the Spin & Win dialog from anywhere on the site. SpinTrigger, mounted
 * once in the root layout, owns the dialog and listens for this event, so a
 * second way in (the footer link) needs no shared state or provider.
 */
export const SPIN_OPEN_EVENT = "finestra:spin-open";

export function openSpin() {
  window.dispatchEvent(new Event(SPIN_OPEN_EVENT));
}
