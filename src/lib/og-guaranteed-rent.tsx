import { ImageResponse } from "next/og";

export const ogSize = { width: 1200, height: 630 };

/**
 * The guaranteed-rent share card. One renderer; the main page and each
 * city page have an opengraph-image.tsx of a few lines that names the
 * pill — "For Landlords", "For Landlords in Nottingham" — so a landlord
 * forwarded the Nottingham page sees Nottingham on the card. Colours are
 * literals: next/og cannot read CSS variables.
 */
export function guaranteedRentCard(pill: string, alt: string) {
  return {
    alt,
    render: () => renderCard(pill),
  };
}

function renderCard(pill: string) {
  return new ImageResponse(
    (
      <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "linear-gradient(160deg, #050912 0%, #0f1b36 40%, #1a2e5a 100%)", padding: "60px 80px", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
          <div style={{ width: "48px", height: "48px", borderRadius: "12px", background: "#f4d35e", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "24px", fontWeight: 800, color: "#0f1b36" }}>P</div>
          <span style={{ fontSize: "20px", fontWeight: 800, color: "#ffffff" }}>PropertyVault<span style={{ color: "#f4d35e" }}>.co.uk</span></span>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div style={{ padding: "8px 20px", borderRadius: "20px", background: "rgba(244,211,94,0.15)", color: "#f4d35e", fontSize: "16px", fontWeight: 700, alignSelf: "flex-start" }}>{pill}</div>
          <div style={{ fontSize: "56px", fontWeight: 800, color: "#ffffff", lineHeight: 1.1 }}>Guaranteed rent: coming soon</div>
          <div style={{ fontSize: "22px", color: "#97a5c5" }}>A fixed rent on a 3-5 year lease. Not open yet.</div>
        </div>
      </div>
    ),
    { ...ogSize }
  );
}
