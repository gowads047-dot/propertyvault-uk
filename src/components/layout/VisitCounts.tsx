"use client";

import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { storedConsent } from "@/lib/consent";

/**
 * Vercel's cookieless visit counts and page-speed readings.
 *
 * They store nothing on the device, so they run before the banner is
 * answered, under PECR's statistics exception. That exception needs a free,
 * simple way to object, and "Reject analytics" is it.
 */
const unlessRefused = <T,>(event: T): T | null => (storedConsent() === "essential" ? null : event);

export function VisitCounts() {
  return (
    <>
      <Analytics beforeSend={unlessRefused} />
      <SpeedInsights beforeSend={unlessRefused} />
    </>
  );
}
