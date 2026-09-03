"use client";

import { useCallback, useState } from "react";
import Link from "next/link";
import { ShieldCheck, SlidersHorizontal, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { analyticsConfigured, writeConsent, type ConsentChoice } from "@/lib/consent";
import { useConsent, useHydrated } from "@/components/use-consent";
import { EASE } from "@/components/motion";

/**
 * Consent banner.
 *
 * Three rules it is built around, because most banners break at least one:
 *
 * 1. It gates something real. The analytics beacon does not load until a
 *    visitor accepts, so Reject is not decorative — it genuinely prevents the
 *    script from ever running.
 * 2. Reject is exactly as easy as Accept. Same size, same shape, same row, one
 *    click each. A banner where refusing takes an extra step through a settings
 *    panel is the pattern regulators have been fining companies for.
 * 3. It never asks about things that are not happening. With no analytics token
 *    configured, this component renders nothing at all.
 */
export function ConsentBanner() {
  const [showDetail, setShowDetail] = useState(false);
  const reduce = useReducedMotion();

  // Clearing the stored answer from the footer link re-opens the banner here,
  // because both read the same store.
  const choice = useConsent();
  const hydrated = useHydrated();

  const decide = useCallback((next: ConsentChoice) => {
    writeConsent(next);
    setShowDetail(false);
  }, []);

  if (!analyticsConfigured || !hydrated || choice !== null) return null;

  return (
    <AnimatePresence>
      <motion.div
        role="dialog"
        aria-labelledby="consent-title"
        aria-describedby="consent-body"
        initial={{ opacity: 0, y: reduce ? 0 : 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: reduce ? 0 : 16 }}
        transition={{ duration: 0.45, ease: EASE, delay: reduce ? 0 : 0.4 }}
        /*
          Sits above the nav (z-70) so it cannot be hidden behind it, but below
          the intro curtain (z-100) so it never appears mid-animation on a first
          visit. Bottom-left keeps the right side free on mobile, where the
          theme and menu controls live.
        */
        className="fixed bottom-4 left-4 right-4 z-[88] sm:right-auto sm:max-w-md"
      >
        <div className="card-surface overflow-hidden rounded-2xl p-5 shadow-xl sm:p-6">
          <div className="flex items-start gap-4">
            <span
              aria-hidden
              className="grid size-10 shrink-0 place-items-center rounded-xl bg-accent-tint text-accent"
            >
              <ShieldCheck strokeWidth={1.75} className="size-5" />
            </span>

            <div className="min-w-0">
              <h2
                id="consent-title"
                className="font-display text-[15px] font-semibold tracking-tight"
              >
                Privacy &amp; consent preferences
              </h2>
              <p
                id="consent-body"
                className="mt-1.5 text-[13.5px] leading-relaxed text-muted"
              >
                This site uses no cookies. I would like to count page views with
                cookieless analytics that never profile you or follow you to
                other sites. That is the only thing on this panel, and it stays
                off until you say yes.
              </p>
            </div>
          </div>

          <AnimatePresence>
            {showDetail ? (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: EASE }}
                className="overflow-hidden"
              >
                <dl className="mt-5 space-y-4 border-t border-border pt-5 text-[13px] leading-relaxed">
                  <div>
                    <dt className="flex items-center justify-between gap-3 font-medium text-foreground">
                      Strictly necessary
                      <span className="label !text-muted">Always on</span>
                    </dt>
                    <dd className="mt-1 text-muted">
                      Two values kept in your browser: one so the opening
                      animation plays once per session, one for a light or dark
                      theme you pick. No cookies, nothing sent anywhere.
                    </dd>
                  </div>
                  <div>
                    <dt className="flex items-center justify-between gap-3 font-medium text-foreground">
                      Anonymous analytics
                      <span className="label !text-muted">Your choice</span>
                    </dt>
                    <dd className="mt-1 text-muted">
                      Cloudflare Web Analytics — a cookieless count of which
                      pages get read. No cross-site tracking, no advertising, no
                      profile of you.
                    </dd>
                  </div>
                </dl>
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div className="mt-5 flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setShowDetail((open) => !open)}
              aria-expanded={showDetail}
              aria-label={showDetail ? "Hide details" : "Show details"}
              className="grid size-10 shrink-0 place-items-center rounded-full border border-border text-muted transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              {showDetail ? (
                <X strokeWidth={1.75} className="size-4" />
              ) : (
                <SlidersHorizontal strokeWidth={1.75} className="size-4" />
              )}
            </button>

            {/* Equal weight on purpose — see rule 2 above. */}
            <button
              type="button"
              onClick={() => decide("rejected")}
              className="h-10 flex-1 rounded-full border border-border text-[13.5px] font-medium text-foreground transition-colors duration-200 hover:border-accent hover:text-accent"
            >
              Reject
            </button>
            <button
              type="button"
              onClick={() => decide("accepted")}
              className="h-10 flex-1 rounded-full bg-accent text-[13.5px] font-medium text-accent-foreground transition-opacity duration-200 hover:opacity-90"
            >
              Accept
            </button>
          </div>

          <p className="mt-3.5 text-[12px] leading-relaxed text-muted">
            You can change this any time from the footer.{" "}
            <Link href="/privacy#cookies-and-browser-storage" className="link-underline text-accent">
              Read the privacy policy
            </Link>
            .
          </p>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
