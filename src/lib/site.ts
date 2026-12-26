/**
 * Single source of truth for site-wide constants and public metrics.
 *
 * Anything the site states about itself in more than one place belongs here.
 * Two pages disagreeing about how many calculators exist is a credibility
 * problem, and it is the kind that reappears the moment someone adds #24.
 */

/**
 * The canonical origin, including `www`.
 *
 * This must match whichever host actually serves a 200. The apex domain
 * 308-redirects to `www`, so canonical tags, OpenGraph URLs and sitemap
 * entries all have to use the `www` form — a canonical pointing at a redirect
 * is a self-conflicting signal to search engines.
 */
export const SITE_URL = "https://www.propertyvaultuk.co.uk";

/** Bare host, for display in copy and legal pages. */
export const SITE_HOST = "www.propertyvaultuk.co.uk";

/**
 * Google's "add as preferred source" link for this site.
 *
 * Preferred Sources lets a signed-in reader pin a publisher so it is
 * favoured in Top Stories and in AI Mode / AI Overviews. Google keys the
 * preference on the domain, not the canonical `www` host, and only accepts
 * domains or subdomains — never paths — so this is the bare apex, not
 * SITE_URL. Format per
 * https://developers.google.com/search/docs/appearance/preferred-sources
 */
export const PREFERRED_SOURCE_URL =
  "https://www.google.com/preferences/source?q=propertyvaultuk.co.uk";

/** Absolute URL for a path. Accepts "/foo" or "foo". */
export function canonical(path = "/"): string {
  const p = path.startsWith("/") ? path : `/${path}`;
  return `${SITE_URL}${p}`;
}

/**
 * The origin to send someone back to — Stripe redirects, links in email.
 *
 * Eleven call sites interpolated `process.env.NEXT_PUBLIC_SITE_URL` straight
 * into a URL with no fallback. Unset, that produces
 * "undefined/academy/dashboard?success=1", which Stripe rejects when the
 * session is created — so an unset variable does not degrade checkout, it
 * stops it. The email links would have pointed at "undefined/..." too.
 *
 * The environment variable still wins, so a preview deployment can point at
 * itself. It just cannot produce a broken URL by being absent.
 */
/**
 * The share card, for a page that sets its own openGraph block.
 *
 * Next does not merge openGraph field by field: a page that declares the
 * object gets exactly what it declares, and inherits none of the parent's
 * remaining fields. So a page setting title, description and url — and
 * nothing else — silently drops the site's image and appears in WhatsApp,
 * LinkedIn and iMessage as a bare link.
 *
 * Four pages were doing that, including /ask, /vault, and the guaranteed-rent
 * comparison page somebody would actually forward to a landlord.
 */
export function ogImages(alt: string, path = "/opengraph-image/"): { url: string; width: number; height: number; alt: string }[] {
  return [{ url: `${SITE_URL}${path}`, width: 1200, height: 630, alt }];
}

export function siteOrigin(): string {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  return fromEnv && /^https?:\/\//.test(fromEnv) ? fromEnv.replace(/\/+$/, "") : SITE_URL;
}

/**
 * Cities with a dedicated guaranteed-rent landing page.
 *
 * `slug` must match a directory under src/app/guaranteed-rent. Several pages
 * list these cities in prose; import from here rather than retyping them, so
 * adding a seventh city does not leave five pages still saying "six".
 */
export const guaranteedRentCities = [
  { slug: "birmingham", name: "Birmingham" },
  { slug: "coventry",   name: "Coventry" },
  { slug: "derby",      name: "Derby" },
  { slug: "leicester",  name: "Leicester" },
  { slug: "nottingham", name: "Nottingham" },
  { slug: "sheffield",  name: "Sheffield" },
] as const;

/** Pages that now only point to the official GOV.UK form. */
export const WITHDRAWN_TEMPLATES: string[] = ["ast", "section-8-notice", "section-13-notice"];

/**
 * Public metrics quoted in marketing copy.
 *
 * Counts here are asserted against the filesystem by src/lib/site.test.ts, so
 * adding a calculator without updating this number fails the test run rather
 * than silently shipping an inconsistency.
 *
 * Only add a figure here if it can be derived from the repo or evidenced.
 * Audience/traction numbers (landlords, properties managed, ratings) are
 * deliberately absent — see docs/CLAIMS.md.
 */
export const siteMetrics = {
  /** Directories under src/app/calculators (includes the Deal Analyser). */
  calculators: 23,
  /** Directories under src/app/templates, except WITHDRAWN_TEMPLATES. */
  templates: 16,
  /** City guides under src/app/areas, excluding the postcodes hub. */
  areaGuides: 20,
  /** Directories under src/app/blog. */
  blogPosts: 30,
  /** Cities with a dedicated guaranteed-rent landing page. */
  guaranteedRentCities: guaranteedRentCities.length,
} as const;

/**
 * The one address, for everything.
 *
 * The site used to publish ten: privacy@, legal@, press@, editorial@,
 * partnerships@, complaints@, escalations@ and accessibility@ on
 * propertyvault.uk, plus hello@ here — and it sent mail from nass@, noreply@
 * and alerts@ on top. Exactly one mailbox exists (the Hostinger plan allows a
 * single one), so every other address was a dead end: send-only at best, and a
 * bounce for anyone who pressed Reply on a starter pack or a rent reminder.
 *
 * Publishing an address nobody reads is worse than publishing none. One
 * address, one inbox, forwarded to Gmail.
 *
 * Everything routes here — the published contact points, the From on outbound
 * mail, and the Reply-To. Import it rather than writing the string out, so a
 * future change is one edit and cannot go stale in a corner of the site.
 */
export const CONTACT_EMAIL = "info@propertyvaultuk.co.uk";

/** Where replies to transactional email go. */
export const REPLY_TO = CONTACT_EMAIL;

/**
 * The From on outbound mail. Same mailbox, so a reply reaches a human.
 * Display name kept friendly; automated mail should still feel answerable.
 */
export const MAIL_FROM = `PropertyVault UK <${CONTACT_EMAIL}>`;

// The admin gate lives in src/lib/admin.ts, not here. This module is imported
// by client components, and anything it reads from a NEXT_PUBLIC_ variable is
// inlined into the browser bundle — which is exactly how the owner's personal
// address used to end up in the shipped JavaScript.
