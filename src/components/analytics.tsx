"use client";

import Script from "next/script";
import { site } from "@/lib/site";
import { analyticsConfigured } from "@/lib/consent";
import { useConsent } from "@/components/use-consent";

/**
 * The thing the banner actually gates.
 *
 * Nothing is rendered — and so nothing is requested, and no beacon runs —
 * until a visitor has accepted. That is what makes Reject a real choice rather
 * than a button that dismisses a panel while the tracking loads anyway, which
 * is how a depressing number of consent banners behave.
 *
 * Cloudflare Web Analytics is used because it sets no cookies and builds no
 * cross-site profile. Gating a cookieless beacon behind consent is stricter
 * than the law demands; it is a deliberate choice, and it is what lets the
 * banner ask an honest question.
 */
export function Analytics() {
  const consented = useConsent() === "accepted";

  if (!analyticsConfigured || !consented) return null;

  return (
    <Script
      src="https://static.cloudflareinsights.com/beacon.min.js"
      strategy="afterInteractive"
      data-cf-beacon={JSON.stringify({ token: site.analyticsToken })}
    />
  );
}
