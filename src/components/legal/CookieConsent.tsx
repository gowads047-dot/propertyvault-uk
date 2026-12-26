"use client";

import { useState, useEffect } from "react";
import Link from "@/components/ui/Link";
import { applyConsent } from "@/lib/consent";
import { loadGtag } from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

/**
 * Rendered on the server, shown by default. It used to start hidden and
 * mount from the effect below, which on a throttled phone put it on screen
 * seconds after the rest of the page — and, being the largest text block to
 * appear, it became the homepage's largest contentful paint. Now it is in
 * the HTML from the first byte. For a visitor who has already answered, the
 * consent-init script in the root layout adds html.consented before first
 * paint and globals.css hides .cookie-banner under it, so nothing flashes;
 * the effect then takes it out of the tree as well.
 */
// One style for both answers: refusing has to be as easy to see as accepting.
const CHOICE = "px-5 py-2.5 text-sm font-semibold border border-white rounded-lg hover:bg-white/10 transition-colors";

export function CookieConsent() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const consent = localStorage.getItem("cookie_consent");
    // eslint-disable-next-line react-hooks/set-state-in-effect -- reads localStorage, which is unavailable during render; reading it in an initialiser causes a hydration mismatch
    if (consent) setVisible(false);
  }, []);

  function accept() {
    applyConsent("all");
    loadGtag();
    captureAttribution();
    setVisible(false);
  }

  function reject() {
    applyConsent("essential");
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div role="region" aria-label="Cookie consent" className="cookie-banner fixed bottom-0 left-0 right-0 z-[100] bg-navy-900 text-white border-t border-navy-700 shadow-2xl">
      <div className="container-max px-4 py-4 md:py-5">
        <div className="flex flex-col md:flex-row md:items-center gap-4">
          <div className="flex-1">
            <p className="text-sm leading-relaxed">
              We would like to use Google Analytics cookies to see how the site is used, and to remember which link brought you here. Nothing is set unless you allow it, and you can change your mind at any time.{" "}
              <Link href="/cookies" className="text-gold-400 underline hover:text-gold-300">
                Read our Cookie Policy
              </Link>
            </p>
          </div>
          <div className="flex gap-3 flex-shrink-0">
            <button
              onClick={reject}
              className={CHOICE}
            >
              Reject analytics
            </button>
            <button
              onClick={accept}
              className={CHOICE}
            >
              Allow analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
