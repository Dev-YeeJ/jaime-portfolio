"use client";

import { useSyncExternalStore } from "react";
import { CONSENT_EVENT, readConsent, type ConsentChoice } from "@/lib/consent";

/**
 * The stored consent answer, read the way React wants an external store read.
 *
 * `localStorage` is exactly that — state owned outside React — so this is
 * `useSyncExternalStore` rather than an effect that copies it into local state.
 * Subscribing to `storage` as well as the in-page event means answering in one
 * tab settles the banner in every other open tab, which is what a visitor
 * expects from a decision this global.
 *
 * `readConsent` returns a string or null, so snapshots compare cleanly by
 * value and cannot spin the render loop the way an object snapshot would.
 */
function subscribe(onStoreChange: () => void) {
  window.addEventListener(CONSENT_EVENT, onStoreChange);
  window.addEventListener("storage", onStoreChange);
  return () => {
    window.removeEventListener(CONSENT_EVENT, onStoreChange);
    window.removeEventListener("storage", onStoreChange);
  };
}

export function useConsent(): ConsentChoice | null {
  return useSyncExternalStore(subscribe, readConsent, () => null);
}

const noSubscribe = () => () => {};

/**
 * False during server render and hydration, true afterwards.
 *
 * Without it the banner would render into the HTML and then vanish for anyone
 * who already answered — a flash of a consent panel at every page load. The
 * server snapshot is the honest one: on the server there is no stored answer
 * to know about.
 */
export function useHydrated(): boolean {
  return useSyncExternalStore(
    noSubscribe,
    () => true,
    () => false,
  );
}
