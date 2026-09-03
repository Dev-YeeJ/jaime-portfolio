/* -------------------------------------------------------------------------- */
/*  Consent                                                                    */
/* -------------------------------------------------------------------------- */

import { site } from "@/lib/site";

/**
 * Consent only means something when there is something to consent to.
 *
 * The banner, the stored choice and the analytics beacon are all keyed off one
 * switch: `site.analyticsToken`. With no token the site loads no analytics, so
 * no banner appears and the privacy policy says there is nothing to consent to.
 * Paste a token and all three turn on together — the banner appears, the beacon
 * stays blocked until someone accepts, and the policy text changes to match.
 *
 * That coupling is the whole point. A banner that asks permission for tracking
 * that does not exist is not compliance, it is decoration, and it tells the
 * visitor something untrue about the site they are on.
 */
export const CONSENT_KEY = "jy-consent";

export type ConsentChoice = "accepted" | "rejected";

/** True when the site actually has something that needs consent. */
export const analyticsConfigured = site.analyticsToken.length > 0;

export function readConsent(): ConsentChoice | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = window.localStorage.getItem(CONSENT_KEY);
    return stored === "accepted" || stored === "rejected" ? stored : null;
  } catch {
    // Private mode and blocked site data both throw. No stored choice means the
    // banner asks again, which is the safe direction to fail in.
    return null;
  }
}

export function writeConsent(choice: ConsentChoice) {
  try {
    window.localStorage.setItem(CONSENT_KEY, choice);
  } catch {
    // The choice still applies to this page view; it just will not persist.
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: choice }));
}

export function clearConsent() {
  try {
    window.localStorage.removeItem(CONSENT_KEY);
  } catch {
    /* nothing to clear */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: null }));
}

/** Lets the banner, the beacon and the footer link react to one another. */
export const CONSENT_EVENT = "jy-consent-change";
