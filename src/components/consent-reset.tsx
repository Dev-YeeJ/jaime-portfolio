"use client";

import { analyticsConfigured, clearConsent } from "@/lib/consent";
import { useConsent, useHydrated } from "@/components/use-consent";

/**
 * Withdrawing consent has to be as easy as giving it, so the footer carries a
 * permanent way back to the choice. Clearing the stored answer re-opens the
 * banner immediately — no reload, no buried settings page.
 *
 * It only appears once a choice exists to change, which keeps the footer clean
 * on a site that is not yet running analytics at all.
 */
export function ConsentReset() {
  const hasChoice = useConsent() !== null;
  const hydrated = useHydrated();

  if (!analyticsConfigured || !hydrated || !hasChoice) return null;

  return (
    <button
      type="button"
      onClick={clearConsent}
      className="link-underline transition-colors hover:text-foreground"
    >
      Privacy choices
    </button>
  );
}
