import {
  Body,
  Button,
  Column,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Row,
  Section,
  Text,
} from "@react-email/components";
import { siteMetrics } from "@/lib/site";

interface StarterPackEmailProps {
  name: string;
  userType?: string | null;
  /** The signed one-click unsubscribe link; absent when no secret is configured. */
  unsubscribeUrl?: string | null;
  /**
   * Shows an apology line above the greeting. Used only by the one-off
   * backfill for people who signed up while the sending domain was
   * unverified and never received their pack. Off for normal sends.
   */
  delayed?: boolean;
}

const BASE = "https://www.propertyvaultuk.co.uk";
const GOLD = "#c9a84c";
const NAVY = "#0f1b36";
const GREY_BG = "#f4f6f9";
const TEXT = "#374151";
const MUTED = "#6b7280";

const CALCULATORS = [
  { label: "BTL Mortgage Stress Test", desc: "Will your deal pass the lender's ICR test?", href: `${BASE}/calculators/btl-mortgage` },
  { label: "Rental Yield Calculator", desc: "Gross and net yield on any property in seconds", href: `${BASE}/calculators/rental-yield` },
  { label: "Stamp Duty Calculator", desc: "Exact SDLT for standard, BTL, and first-time buyers", href: `${BASE}/calculators/stamp-duty` },
  { label: "Monthly Cash Flow", desc: "Full P&L after mortgage, voids, fees and costs", href: `${BASE}/calculators/monthly-cashflow` },
  { label: "Void Period Cost", desc: "See exactly what empty months are costing you", href: `${BASE}/calculators/void-period` },
];

const GUIDES = [
  { label: "Renters' Rights Act 2025 — Landlord Checklist", href: `${BASE}/blog/renters-reform-act-landlord-checklist` },
  { label: "Section 24 Explained — How It Affects Your Tax Bill", href: `${BASE}/blog/section-24-explained` },
  { label: "How to Pass the BTL Mortgage Stress Test", href: `${BASE}/blog/how-to-pass-btl-mortgage-stress-test` },
  { label: "BRRR Strategy Explained", href: `${BASE}/blog/brrr-strategy-explained` },
  { label: "Guaranteed Rent vs Traditional Letting", href: `${BASE}/blog/guaranteed-rent-vs-traditional-letting` },
];

const CHECKLIST = [
  { n: "1", text: "Stop using Section 21 — it is now abolished. Use Section 8 with a specific ground." },
  { n: "2", text: "Update your tenancy agreement — fixed-term ASTs are no longer valid for new tenancies." },
  { n: "3", text: "Set up Section 13 rent review process — the only legal way to increase rent." },
  { n: "4", text: "Get ready for the PRS Database — your council area has a date to register. The PRS Ombudsman is not open yet." },
  { n: "5", text: "Use the official GOV.UK forms for rent increases (Form 4A) and possession (Form 3A)." },
  { n: "6", text: "Deal with damp, mould and other hazards promptly and keep a record. Awaab's Law time limits will be extended to private lets later." },
  { n: "7", text: "Create a pet policy — you must respond to pet requests in writing within 28 days." },
];

export default function StarterPackEmail({ name, delayed = false, unsubscribeUrl }: StarterPackEmailProps) {
  const firstName = name.split(" ")[0];

  return (
    <Html lang="en">
      <Head />
      <Preview>Your free property starter pack from PropertyVault UK — calculators, guides, and your landlord compliance checklist.</Preview>
      <Body style={{ backgroundColor: GREY_BG, fontFamily: "Georgia, 'Times New Roman', serif", margin: 0, padding: 0 }}>

        {/* ── HEADER ── */}
        <Section style={{ backgroundColor: NAVY, padding: "24px 0 0" }}>
          <Container style={{ maxWidth: 600, margin: "0 auto", padding: "0 24px" }}>
            <Row>
              <Column>
                <Text style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontSize: 22, fontWeight: 700, margin: 0, letterSpacing: "-0.5px" }}>
                  PropertyVault <span style={{ color: "rgba(255,255,255,0.4)", fontWeight: 400, fontSize: 14 }}>.co.uk</span>
                </Text>
              </Column>
            </Row>

            <Section style={{ paddingTop: 28, paddingBottom: 36 }}>
              <Text style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 10px" }}>
                Free Property Starter Pack
              </Text>
              <Heading as="h1" style={{ color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: 28, fontWeight: 800, lineHeight: 1.15, margin: "0 0 16px", letterSpacing: "-0.5px" }}>
                Everything you need to make smarter property decisions.
              </Heading>
              {delayed && (
                <Text style={{ color: GOLD, fontSize: 14, lineHeight: 1.6, margin: "0 0 16px", padding: "12px 14px", backgroundColor: "rgba(201,168,76,0.10)", borderRadius: 8 }}>
                  Apologies — you asked for this a while ago and a fault on our side
                  meant it never sent. That is fixed. Here it is, in full.
                </Text>
              )}
              <Text style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.6, margin: "0 0 24px" }}>
                Hi {firstName} — here is your starter pack. Bookmark it, share it with your accountant, come back to it whenever you need it. Everything below is free.
              </Text>
            </Section>
          </Container>

          {/* Gold divider line */}
          <div style={{ height: 4, backgroundColor: GOLD }} />
        </Section>

        <Container style={{ maxWidth: 600, margin: "0 auto", padding: "0 24px" }}>

          {/* ── INTRO NOTE ── */}
          <Section style={{ padding: "32px 0 8px" }}>
            <Text style={{ color: TEXT, fontSize: 15, lineHeight: 1.7, margin: 0 }}>
              I put this together because most landlord resources online are either too vague or trying to sell you something. These tools are genuinely free, no upsell. Use the calculators before every deal, and read the compliance guide before your next tenancy starts — the rules changed significantly under the Renters' Rights Act.
            </Text>
            <Text style={{ color: MUTED, fontSize: 13, margin: "12px 0 0", fontStyle: "italic" }}>
              — Nass, PropertyVault UK
            </Text>
          </Section>

          <Hr style={{ borderColor: "#e5e7eb", margin: "24px 0" }} />

          {/* ── CALCULATORS ── */}
          <Section style={{ padding: "8px 0" }}>
            <Text style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 6px" }}>
              Section 1
            </Text>
            <Heading as="h2" style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
              🧮 Free Calculators
            </Heading>
            <Text style={{ color: MUTED, fontSize: 13, margin: "0 0 20px" }}>
              Run the numbers before you make any decision. These are the 5 we recommend landlords bookmark.
            </Text>

            {CALCULATORS.map((calc) => (
              <Section key={calc.href} style={{ backgroundColor: "#ffffff", borderRadius: 8, border: "1px solid #e5e7eb", padding: "14px 18px", marginBottom: 8 }}>
                <Row>
                  <Column style={{ verticalAlign: "middle" }}>
                    <Text style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontWeight: 700, fontSize: 14, margin: "0 0 2px" }}>{calc.label}</Text>
                    <Text style={{ color: MUTED, fontSize: 12, margin: 0 }}>{calc.desc}</Text>
                  </Column>
                  <Column style={{ width: 80, textAlign: "right", verticalAlign: "middle" }}>
                    <Link href={calc.href} style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontSize: 12, fontWeight: 700, textDecoration: "none" }}>
                      Open →
                    </Link>
                  </Column>
                </Row>
              </Section>
            ))}
          </Section>

          <Hr style={{ borderColor: "#e5e7eb", margin: "28px 0" }} />

          {/* ── GUIDES ── */}
          <Section style={{ padding: "8px 0" }}>
            <Text style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 6px" }}>
              Section 2
            </Text>
            <Heading as="h2" style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
              📚 Essential Reading
            </Heading>
            <Text style={{ color: MUTED, fontSize: 13, margin: "0 0 20px" }}>
              Five guides every landlord should have read by now.
            </Text>

            {GUIDES.map((g, i) => (
              <Row key={g.href} style={{ marginBottom: 12 }}>
                <Column style={{ width: 28, verticalAlign: "top" }}>
                  <Text style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontWeight: 800, fontSize: 13, margin: "2px 0 0" }}>{i + 1}.</Text>
                </Column>
                <Column style={{ verticalAlign: "top" }}>
                  <Link href={g.href} style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 600, textDecoration: "underline", textDecorationColor: GOLD }}>
                    {g.label}
                  </Link>
                </Column>
              </Row>
            ))}
          </Section>

          <Hr style={{ borderColor: "#e5e7eb", margin: "28px 0" }} />

          {/* ── COMPLIANCE CHECKLIST ── */}
          <Section style={{ backgroundColor: "#fff8ed", borderRadius: 12, border: `2px solid ${GOLD}`, padding: "24px 24px 16px" }}>
            <Text style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 6px" }}>
              Section 3
            </Text>
            <Heading as="h2" style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
              ✅ Landlord Compliance Checklist
            </Heading>
            <Text style={{ color: TEXT, fontSize: 13, margin: "0 0 20px", lineHeight: 1.6 }}>
              The Renters' Rights Act is live. These are 7 things to check now.
            </Text>

            {CHECKLIST.map((item) => (
              <Row key={item.n} style={{ marginBottom: 12 }}>
                <Column style={{ width: 28, verticalAlign: "top" }}>
                  <div style={{ width: 20, height: 20, borderRadius: 4, border: `2px solid ${GOLD}`, display: "inline-block", marginTop: 1 }} />
                </Column>
                <Column style={{ verticalAlign: "top" }}>
                  <Text style={{ color: TEXT, fontSize: 13, lineHeight: 1.55, margin: 0 }}>
                    <span style={{ fontWeight: 700, fontFamily: "Arial, sans-serif" }}>Item {item.n}. </span>
                    {item.text}
                  </Text>
                </Column>
              </Row>
            ))}

            <Section style={{ paddingTop: 8 }}>
              <Button href={`${BASE}/blog/renters-reform-act-landlord-checklist`}
                style={{ backgroundColor: NAVY, color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 700, padding: "10px 20px", borderRadius: 8, textDecoration: "none", display: "inline-block" }}>
                Read the full 12-item checklist →
              </Button>
            </Section>
          </Section>

          <Hr style={{ borderColor: "#e5e7eb", margin: "28px 0" }} />

          {/* ── TEMPLATES ── */}
          <Section style={{ padding: "8px 0" }}>
            <Text style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 6px" }}>
              Section 4
            </Text>
            <Heading as="h2" style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 20, fontWeight: 800, margin: "0 0 4px" }}>
              📄 Free Templates
            </Heading>
            <Text style={{ color: MUTED, fontSize: 13, margin: "0 0 16px" }}>
              Fill in and save as PDF. For notices and tenancy agreements, use the official forms.
            </Text>

            <Row>
              <Column style={{ paddingRight: 8 }}>
                <Section style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "12px 14px" }}>
                  <Link href={`${BASE}/templates/tenant-application`} style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Tenant Application</Link>
                  <Text style={{ color: MUTED, fontSize: 11, margin: "4px 0 0" }}>Collect what you need to check</Text>
                </Section>
              </Column>
              <Column style={{ paddingLeft: 8 }}>
                <Section style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "12px 14px" }}>
                  <Link href={`${BASE}/templates/inventory-checklist`} style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Inventory Checklist</Link>
                  <Text style={{ color: MUTED, fontSize: 11, margin: "4px 0 0" }}>Record condition room by room</Text>
                </Section>
              </Column>
            </Row>
            <Row style={{ marginTop: 8 }}>
              <Column style={{ paddingRight: 8 }}>
                <Section style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "12px 14px" }}>
                  <Link href={`${BASE}/templates/landlord-compliance`} style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>Compliance Checklist</Link>
                  <Text style={{ color: MUTED, fontSize: 11, margin: "4px 0 0" }}>Certificates and dates to track</Text>
                </Section>
              </Column>
              <Column style={{ paddingLeft: 8 }}>
                <Section style={{ backgroundColor: "#ffffff", border: "1px solid #e5e7eb", borderRadius: 8, padding: "12px 14px" }}>
                  <Link href={`${BASE}/templates`} style={{ color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 13, fontWeight: 600, textDecoration: "none" }}>View all ${siteMetrics.templates} templates →</Link>
                  <Text style={{ color: MUTED, fontSize: 11, margin: "4px 0 0" }}>Rent receipts, inspections & more</Text>
                </Section>
              </Column>
            </Row>
          </Section>

          <Hr style={{ borderColor: "#e5e7eb", margin: "28px 0" }} />

          {/* ── GUARANTEED RENT CTA ── */}
          <Section style={{ backgroundColor: NAVY, borderRadius: 12, padding: "28px 24px", textAlign: "center" as const }}>
            <Text style={{ color: GOLD, fontFamily: "Arial, sans-serif", fontSize: 11, fontWeight: 700, textTransform: "uppercase", letterSpacing: "2px", margin: "0 0 10px" }}>
              Coming soon: Birmingham · Nottingham · Derby · Leicester · Coventry · Sheffield
            </Text>
            <Heading as="h2" style={{ color: "#ffffff", fontFamily: "Arial, sans-serif", fontSize: 22, fontWeight: 800, margin: "0 0 12px", lineHeight: 1.2 }}>
              A fixed rent on a 3–5 year lease
            </Heading>
            <Text style={{ color: "rgba(255,255,255,0.6)", fontSize: 14, lineHeight: 1.65, margin: "0 0 24px" }}>
              We are setting up a service that leases homes from landlords at a fixed rent, due whether or not the property is occupied. It has not started yet. Structure, buildings insurance, the boiler and major electrical work would stay with you.
            </Text>
            <Button href={`${BASE}/guaranteed-rent`}
              style={{ backgroundColor: GOLD, color: NAVY, fontFamily: "Arial, sans-serif", fontSize: 14, fontWeight: 800, padding: "14px 28px", borderRadius: 10, textDecoration: "none", display: "inline-block" }}>
              Read how it will work →
            </Button>
          </Section>

          {/* ── FOOTER ── */}
          <Section style={{ padding: "28px 0 32px", textAlign: "center" as const }}>
            <Text style={{ color: MUTED, fontSize: 12, margin: "0 0 6px" }}>
              Questions? WhatsApp Nass directly:{" "}
              <Link href="https://wa.me/447415721628" style={{ color: GOLD, textDecoration: "none", fontWeight: 600 }}>message us on WhatsApp</Link>
            </Text>
            <Text style={{ color: MUTED, fontSize: 12, margin: "0 0 16px" }}>
              <Link href={BASE} style={{ color: MUTED, textDecoration: "underline" }}>propertyvaultuk.co.uk</Link>
            </Text>
            <Hr style={{ borderColor: "#e5e7eb", margin: "16px 0" }} />
            <Text style={{ color: "#9ca3af", fontSize: 11, margin: 0, lineHeight: 1.6 }}>
              You received this because you signed up at propertyvaultuk.co.uk.{" "}
              No spam — this is the only email we send unless you enquire about a service.{" "}
              PropertyVault UK · Midlands, England
            </Text>
            {unsubscribeUrl ? (
              <Text style={{ color: "#9ca3af", fontSize: 11, margin: "8px 0 0", lineHeight: 1.6 }}>
                <Link href={unsubscribeUrl} style={{ color: "#9ca3af", textDecoration: "underline" }}>Unsubscribe</Link>
                {" "}— one click, no sign-in.
              </Text>
            ) : null}
          </Section>

        </Container>
      </Body>
    </Html>
  );
}
