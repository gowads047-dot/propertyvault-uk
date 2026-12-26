import { BlogArticleHero } from "@/components/blog/BlogArticleHero";
import Link from "@/components/ui/Link";
import type { Metadata } from "next";
import { FAQList } from "@/components/seo/FAQList";
import { Disclaimer } from "@/components/legal/Disclaimer";
import { ArticleSchema } from "@/components/seo/ArticleSchema";
import { HelpCTA } from "@/components/blog/HelpCTA";

export const metadata: Metadata = {
  title: "PRS Ombudsman & Landlord Database — Timeline and How to Prepare",
  description: "All private landlords in England will have to join the PRS Ombudsman under the Renters' Rights Act 2025. It is not open yet — the timeline and how to prepare.",
  keywords: "PRS ombudsman registration landlord, private rented sector ombudsman UK, landlord ombudsman registration 2025, Renters Rights Act ombudsman, landlord registration England 2026",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/blog/prs-ombudsman-landlord-registration/" },
  openGraph: {
    title: "PRS Ombudsman & Landlord Database — Timeline and How to Prepare",
    description: "All private landlords in England will have to join the PRS Ombudsman under the Renters' Rights Act 2025. It is not open yet — the timeline and how to prepare.",
    type: "article",
    url: "https://www.propertyvaultuk.co.uk/blog/prs-ombudsman-landlord-registration/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/blog/prs-ombudsman-landlord-registration/opengraph-image/", width: 1200, height: 630, alt: "PRS Ombudsman Landlord Registration" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "PRS Ombudsman & Landlord Database — Timeline and How to Prepare",
    description: "All private landlords in England will have to join the PRS Ombudsman under the Renters' Rights Act 2025. It is not open yet — the timeline and how to prepare.",
  },
};

const faqs = [
  { q: "Do all landlords have to register with the PRS Ombudsman?", a: "They will. The Renters' Rights Act 2025 makes membership mandatory for every private landlord letting residential property in England, self-managing or not — an agent's redress-scheme membership will not cover the landlord. But the scheme is not open: no administrator has been appointed and there is nothing to join today. Mandatory membership is currently expected in 2028; treat that as a planning assumption." },
  { q: "What happens if I don't register with the PRS Ombudsman?", a: "Nothing yet — the scheme is not live and there is no register to join. Once membership becomes mandatory (currently expected in 2028), councils will be able to fine landlords who do not join: up to £7,000 for a first breach, and up to £40,000 or prosecution for continuing or repeat breaches. Landlords will need to be on the PRS Database first, which opened for registration on 15 December 2026, West Midlands first." },
  { q: "How much does PRS Ombudsman registration cost?", a: "The PRS Ombudsman is expected to charge a membership fee to landlords, similar to the existing property agent redress schemes. The government has indicated the fee will be set at a level proportionate to portfolio size — likely a small annual fee per property. Specific fee schedules will be published by the PRS Ombudsman body once fully operational." },
  { q: "What does the PRS Ombudsman actually do?", a: "The PRS Ombudsman resolves disputes between private landlords and tenants without the need for court proceedings. Tenants can bring complaints about maintenance failures, deposit disputes, communication failures, and other breaches of their tenancy agreement. The Ombudsman's decisions are binding on landlords — they can require compensation payments, repairs, or apologies." },
  { q: "Do I need to register if my letting agent is already a member of a redress scheme?", a: "Even if your letting agent is already a member of The Property Ombudsman (TPOS) or the Property Redress Scheme (PRS), you as the landlord must also be individually registered with the PRS Ombudsman. Agent membership and landlord membership are separate requirements under the Renters' Rights Act 2025." },
];

const steps = [
  { n: "1", title: "Know which register is which", body: "The PRS Database is a register of landlords and properties. It opened on 15 December 2026, West Midlands first. The PRS Ombudsman is a complaints scheme, not yet open, currently expected in 2028. The steps below are for the database — there is nothing to do for the Ombudsman today." },
  { n: "2", title: "Gather the dates the database asks for", body: "The published field list asks for the date of the gas safety record, the electrical report (EICR) and the EPC, and the HMO licensing status, for each property. If you cannot put your hand on one of them now, that is the thing to fix first." },
  { n: "3", title: "Budget the fee", body: "£65 per property a year. The first payment is reduced during the rollout: GOV.UK's example is £5.34 for a property registered on 15 December 2026." },
  { n: "4", title: "Watch for your region", body: "The West Midlands is first, with a deadline of 14 March 2027. Other regions follow through 2027. You can register before your region opens, and must register by its end date." },
  { n: "5", title: "Ignore anyone selling Ombudsman registration", body: "Until the scheme is live, there is no portal, no fee and no number. An email or a website offering to register you with the PRS Ombudsman today is either mistaken or a scam." },
];

export default function PRSOmbudsmanGuideArticle() {
  return (
    <>
      <ArticleSchema
        headline="PRS Ombudsman & Landlord Database — Timeline and How to Prepare"
        description="The Ombudsman is not open yet and cannot be joined; the landlord database opened 15 December 2026. What each one is, when it applies, and what to have ready."
        slug="prs-ombudsman-landlord-registration"
        datePublished="2026-08-01"
        section="Landlords"
      />
      <BlogArticleHero
        title="PRS Ombudsman Registration — What Every Landlord Must Do Now"
        excerpt="All private landlords in England will have to join the PRS Ombudsman under the Renters' Rights Act 2025. It is not open yet — the timeline and how to prepare."
        category="Landlords"
        date="July 2026"
        readTime="7 min"
        image="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=1400&q=80"
      />
      <article className="section-padding bg-white">
        <div className="container-max max-w-3xl prose-sm text-navy-600 leading-relaxed space-y-6">

          <div className="not-prose bg-amber-50 border border-amber-200 rounded-xl p-4 text-sm text-amber-900">
            <p className="font-bold mb-1">Registration is not open yet — here is the timeline</p>
            <p>The PRS Ombudsman was created by the Renters&apos; Rights Act 2025, but the scheme is not live and you cannot register today. The PRS Database opened for registration on 15 December 2026, West Midlands first, with other regions called forward through 2027 — <Link href="/landlords/prs-database" className="text-gold-600 font-semibold">what it asks for and what it costs is here</Link>. Mandatory Ombudsman membership is currently expected in 2028. As of mid-2026 no scheme administrator has been appointed, so treat 2028 as a planning assumption rather than a fixed date. Once membership is mandatory, councils will be able to fine landlords who do not join up to £7,000, or up to £40,000 for continuing or repeat breaches. Be wary of any site offering to register you now.</p>
          </div>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>What Is the PRS Ombudsman?</h2>
          <p>The Private Rented Sector (PRS) Ombudsman is a new mandatory dispute resolution body created by the Renters&apos; Rights Act 2025. It replaces the patchwork of voluntary redress schemes that existed previously and extends mandatory membership to private landlords — not just letting agents.</p>
          <p>The Ombudsman handles complaints from tenants about landlord behaviour: maintenance failures, deposit disputes, communication breakdowns, unlawful eviction attempts, and other breaches of the tenancy agreement. Its decisions are binding on landlords and can include compensation orders, requirements to carry out repairs, and formal apologies.</p>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>Who Must Register?</h2>
          <ul className="list-disc pl-6 space-y-2">
            <li><strong>All private landlords</strong> letting residential property in England — regardless of portfolio size. A landlord with one property and a landlord with 100 properties both have the same obligation.</li>
            <li><strong>Self-managing landlords</strong> will register directly with the PRS Ombudsman once the scheme opens.</li>
            <li><strong>Landlords using a letting agent</strong> — your agent&apos;s membership in a redress scheme (TPOS or PRS) does not cover you. You will also need to join individually.</li>
            <li><strong>Portfolio landlords</strong> — register once but list all properties. Each property must be covered.</li>
          </ul>
          <p>Landlords renting through a social housing provider or who have only commercial tenants are exempt. Holiday lets and short-term accommodation (Airbnb-style) are a grey area — take legal advice if your situation is unclear.</p>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>Penalties — for the database, once you are called forward</h2>
          <div className="not-prose grid sm:grid-cols-3 gap-3">
            {[
              { label: "Letting unregistered after your deadline", value: "Up to £7,000" },
              { label: "False information or continuing breach", value: "Up to £40,000" },
              { label: "Also possible", value: "Rent repayment order" },
            ].map(s => (
              <div key={s.label} className="bg-red-50 border border-red-100 rounded-xl p-4 text-center">
                <p className="text-lg font-bold text-red-700 mb-1">{s.value}</p>
                <p className="text-xs text-red-600">{s.label}</p>
              </div>
            ))}
          </div>
          <p>Those are the maximums GOV.UK gives for the database. Tenants can also apply for a rent repayment order in serious cases once registration has opened in their area. Rules about advertising an unregistered property come later. The Ombudsman will have its own penalties, with the same maximums, once membership is compulsory. <Link href="/landlords/prs-database" className="text-gold-600 font-semibold">The database page has the field list, the fee and the dates.</Link></p>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>How to Prepare — Step by Step</h2>
          <div className="not-prose space-y-3">
            {steps.map(s => (
              <div key={s.n} className="flex gap-4 bg-white border border-navy-100 rounded-xl p-4">
                <span className="w-8 h-8 rounded-full bg-gold-400 text-navy-900 text-sm font-bold flex items-center justify-center flex-shrink-0">{s.n}</span>
                <div>
                  <p className="font-bold text-navy-800 text-sm">{s.title}</p>
                  <p className="text-xs text-navy-500 mt-1">{s.body}</p>
                </div>
              </div>
            ))}
          </div>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>What Tenants Can Complain About</h2>
          <p>Once you are registered, your tenants have the right to bring complaints to the PRS Ombudsman. The Ombudsman can investigate:</p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Failure to carry out repairs within a reasonable timeframe</li>
            <li>Deposit deductions you cannot properly evidence</li>
            <li>Harassment or interference with quiet enjoyment</li>
            <li>Failure to provide required documents (EPC, gas safety certificate, How to Rent guide)</li>
            <li>Unlawful attempts to evict without using the Section 8 procedure</li>
            <li>Poor communication or failure to respond to maintenance requests</li>
          </ul>
          <p>The Ombudsman&apos;s process is free for tenants and faster than court. Decisions are made within a set timeframe and compensation awards are binding — landlords cannot appeal to court to overturn an award.</p>

          <h2 className="text-xl font-bold text-navy-800 mt-8" style={{ fontFamily: "var(--font-family-heading)" }}>How Guaranteed Rent Protects You</h2>
          <p>A guaranteed rent company can manage tenants and routine repairs, but it does not take away your own legal duties. As the owner you may still have to register and answer to the Ombudsman, so ask who does what before you sign. Our own service has not started yet.</p>
          <div className="not-prose flex flex-wrap gap-3 mt-4">
            <Link href="/guaranteed-rent" className="btn-gold">See how guaranteed rent works →</Link>
          </div>

          <div className="mt-10 pt-8 border-t border-navy-200 not-prose">
            <h3 className="font-bold text-navy-800 mb-4">Related Guides</h3>
            <div className="grid sm:grid-cols-2 gap-3">
              <Link href="/blog/renters-rights-act" className="group block bg-white rounded-xl border border-navy-100 p-4 hover:shadow-md transition-all">
                <span className="text-xs font-bold text-navy-500">Law</span>
                <p className="font-bold text-navy-800 text-sm group-hover:text-gold-600 transition-colors mt-1">Renters&apos; Rights Act 2025 — Full Guide</p>
              </Link>
              <Link href="/blog/renters-reform-act-landlord-checklist" className="group block bg-white rounded-xl border border-navy-100 p-4 hover:shadow-md transition-all">
                <span className="text-xs font-bold text-navy-500">Landlords</span>
                <p className="font-bold text-navy-800 text-sm group-hover:text-gold-600 transition-colors mt-1">Renters&apos; Rights Act — The Landlord Checklist</p>
              </Link>
              <Link href="/templates/section-8-notice" className="group block bg-white rounded-xl border border-navy-100 p-4 hover:shadow-md transition-all">
                <span className="text-xs font-bold text-navy-500">Guide</span>
                <p className="font-bold text-navy-800 text-sm group-hover:text-gold-600 transition-colors mt-1">Section 8: which form to use</p>
              </Link>
              <Link href="/templates/landlord-compliance" className="group block bg-white rounded-xl border border-navy-100 p-4 hover:shadow-md transition-all">
                <span className="text-xs font-bold text-navy-500">Guide</span>
                <p className="font-bold text-navy-800 text-sm group-hover:text-gold-600 transition-colors mt-1">Landlord Compliance Checklist</p>
              </Link>
            </div>
          </div>

          <FAQList faqs={faqs} />
          <Disclaimer type="general" />
        </div>
        <HelpCTA />
      </article>
    </>
  );
}
