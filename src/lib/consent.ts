/**
 * The visitor's cookie choice, and what it means to Google's consent mode.
 *
 * "all" allows analytics and nothing else. The advertising signals are
 * always denied: the banner asks about analytics only, and the cookie
 * policy says the site has no advertising cookies. Turning advertising on
 * needs its own question in the banner first, not a change here.
 */
export type Consent = "all" | "essential";

const KEY = "cookie_consent";

export function storedConsent(): Consent | null {
  if (typeof window === "undefined") return null;
  try {
    const v = localStorage.getItem(KEY);
    return v === "all" || v === "essential" ? v : null;
  } catch {
    return null;
  }
}

export function consentSignals(granted: boolean): Record<string, "granted" | "denied"> {
  return {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  };
}

/** The Set-Cookie-style strings that expire every Google Analytics cookie, on the host and each parent domain. */
export function expireAnalyticsCookies(cookies: string, host: string): string[] {
  const names = cookies.split(";").map(c => c.split("=")[0].trim()).filter(n => /^_(ga|gid|gat|gcl)(_|$)/.test(n));
  const labels = host.split(".");
  const domains = ["", ...labels.slice(0, -1).map((_, i) => `; domain=.${labels.slice(i).join(".")}`)];
  return names.flatMap(n => domains.map(d => `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d}`));
}

/**
 * Store a choice and make it true straight away. Refusing has to undo an
 * earlier yes as well as record a no, so it also removes what the yes left.
 */
export function applyConsent(choice: Consent): void {
  try {
    localStorage.setItem(KEY, choice);
    if (choice === "essential") localStorage.removeItem("pv_attribution");
  } catch {
    // Storage blocked: the choice still applies to this page view.
  }
  window.gtag?.("consent", "update", consentSignals(choice === "all"));
  if (choice === "essential") {
    for (const c of expireAnalyticsCookies(document.cookie, window.location.hostname)) document.cookie = c;
  }
}
