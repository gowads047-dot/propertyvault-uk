import { describe, it, expect } from "vitest";
import { consentSignals, expireAnalyticsCookies } from "./consent";

describe("consentSignals", () => {
  it("follows the choice for analytics and never grants advertising", () => {
    const ads = { ad_storage: "denied", ad_user_data: "denied", ad_personalization: "denied" };
    expect(consentSignals(true)).toEqual({ analytics_storage: "granted", ...ads });
    expect(consentSignals(false)).toEqual({ analytics_storage: "denied", ...ads });
  });
});

describe("expireAnalyticsCookies", () => {
  const out = expireAnalyticsCookies("_ga=1; _ga_ABC=2; theme=dark; _gaming=3", "www.propertyvaultuk.co.uk");

  it("expires every Google Analytics cookie on the host and its parent domains", () => {
    for (const n of ["_ga=;", "_ga_ABC=;"]) {
      expect(out.some(c => c.startsWith(n) && c.endsWith("path=/"))).toBe(true);
      expect(out.some(c => c.startsWith(n) && c.endsWith("domain=.propertyvaultuk.co.uk"))).toBe(true);
    }
  });

  it("leaves other cookies alone", () => {
    expect(out.some(c => /^(theme|_gaming)=/.test(c))).toBe(false);
  });
});
