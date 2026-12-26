import Link from "@/components/ui/Link";
import type { Metadata } from "next";
import { Disclaimer } from "@/components/legal/Disclaimer";
import { FAQList } from "@/components/seo/FAQList";
import { GRQuoteWidget } from "@/components/guaranteed-rent/GRQuoteWidget";
import { EnquiryForm } from "@/components/guaranteed-rent/EnquiryForm";
import { compare, money, DEFAULT_ASSUMPTIONS } from "@/lib/guaranteed-rent-model";

/**
 * One set of assumptions, shared with the quote widget. The page and the
 * widget used to keep separate copies and printed different void costs for
 * the same property, because one of them divided the monthly rent by four.
 */
const A = DEFAULT_ASSUMPTIONS;
const GR = compare(A);

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Guaranteed Rent Scheme",
  provider: {
    "@type": "LocalBusiness",
    name: "PropertyVault UK",
    url: "https://www.propertyvaultuk.co.uk",
  },
  description: "A planned guaranteed rent service for landlords: a 3–5 year lease with a fixed monthly rent. Not taking on properties yet.",
  serviceType: "Guaranteed Rent",
  areaServed: [
    { "@type": "City", name: "Birmingham" },
    { "@type": "City", name: "Nottingham" },
    { "@type": "City", name: "Derby" },
    { "@type": "City", name: "Leicester" },
    { "@type": "City", name: "Coventry" },
    { "@type": "City", name: "Sheffield" },
  ],
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: "https://www.propertyvaultuk.co.uk" },
    { "@type": "ListItem", position: 2, name: "Guaranteed Rent", item: "https://www.propertyvaultuk.co.uk/guaranteed-rent" },
  ],
};

const guaranteedRentFaqs = [
  { q: "How much rent would I receive with guaranteed rent?", a: "We expect 80-90% of market rent. You would pay no agent fee and carry no void risk while the lease is paid, and we would cover day-to-day repairs and the compliance certificates, so the gap narrows once those are counted. Against a letting agent that usually leaves you ahead; against managing it yourself the two land close together, and what you gain is certainty rather than income. The worked example above shows both, with every assumption listed." },
  { q: "Is this the same as rent-to-rent?", a: "Structurally, yes — and you should hear that from us rather than find it out. We would take a lease on your property for three to five years, pay you a fixed rent whether it is occupied or not, and place the occupier ourselves. The Property Redress Scheme describes guaranteed rent and rent-to-rent as the same arrangement, and this site's own guide to rent-to-rent defines the model in the same terms we use here: a three-to-five-year lease at 10-20% below market rent. What differs between operators is not the structure, it is who is doing it and what the lease says. That is why our lease terms are on the table before you commit to anything, why we tell you to get your mortgage lender's answer in writing first, and why we say plainly that we are a private company rather than a council or a housing association." },
  { q: "Do I still own my property with guaranteed rent?", a: "Yes — you retain 100% ownership. We would lease the property from you under a formal agreement, similar to a commercial tenant. Selling during the lease would be subject to its terms." },
  { q: "What types of property qualify for guaranteed rent?", a: "Most residential properties qualify — houses, flats, bungalows, and HMOs from 1 bedroom upwards. The property must meet basic habitability and safety standards." },
  { q: "Who are the tenants in a guaranteed rent scheme?", a: "We would find, reference and manage the tenants. You would have no direct contact with them — we would handle referencing, day-to-day management, maintenance and any issues that arise for the length of the lease." },
  { q: "What about repairs and maintenance with guaranteed rent?", a: "We would handle the day-to-day at our cost for the length of the lease — tenant-reported repairs, general wear and tear and routine maintenance. As the owner you would remain responsible for the building structure, buildings insurance, the boiler and any major electrical work. We would arrange that work and tell you in advance, but the cost would be yours." },
  { q: "How long is a guaranteed rent lease?", a: "Typically 3-5 years. Longer leases provide greater income security and may attract a higher guaranteed rent amount." },
  { q: "How quickly can guaranteed rent start?", a: "We are not taking on properties yet, so we cannot give a date. Register your interest and we will tell you when we start." },
  { q: "What areas will you cover for guaranteed rent?", a: "We plan to start in Birmingham, Nottingham, Derby, Leicester, Coventry, and Sheffield — and the surrounding areas within approximately 30 minutes of each city centre." },
  { q: "Is guaranteed rent better than using a letting agent?", a: "On the worked example above it is about £1,326 a year better, because you are not paying the 8-12% management fee on top of the voids, maintenance and compliance every landlord carries. Whether that holds for your property depends on your own numbers — a property that never sits empty and rarely needs work narrows the gap considerably." },
  { q: "What happens at the end of a guaranteed rent lease?", a: "Your property would be returned in the condition it was at the start of the lease (fair wear and tear excepted). You could then renew the lease with us, let privately, or sell." },
];

export const metadata: Metadata = {
  title: "Guaranteed Rent for Landlords | PropertyVault UK",
  description: "Guaranteed rent for Midlands landlords: how a 3-5 year lease at a fixed rent works, and its limits. Planned for Birmingham, Nottingham, Derby, Leicester, Coventry, Sheffield.",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/guaranteed-rent/" },
  openGraph: {
    title: "Guaranteed Rent for Landlords | PropertyVault UK",
    description: "Coming soon: a 3–5 year lease at a fixed monthly rent. How it would work, and its limits.",
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/guaranteed-rent/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/guaranteed-rent/opengraph-image/", width: 1200, height: 630, alt: "Guaranteed Rent for Landlords" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Guaranteed Rent for Landlords | PropertyVault UK",
    description: "Coming soon: a 3–5 year lease at a fixed monthly rent in Birmingham, Nottingham, Derby, Leicester, Coventry and Sheffield.",
  },
};

export default function GuaranteedRentPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      {/* Hero */}
      <section className="gradient-navy relative overflow-hidden py-20 md:py-28">
        <div className="absolute inset-0">
          <div className="absolute top-10 right-[10%] w-[400px] h-[400px] bg-gold-400/5 rounded-full blur-[100px]" />
          <div className="absolute bottom-10 left-[5%] w-[300px] h-[300px] bg-navy-400/10 rounded-full blur-[80px]" />
        </div>
        <div className="container-max px-4 relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full text-gold-400 text-sm font-semibold mb-8">
              <span className="w-2 h-2 bg-gold-400 rounded-full animate-pulse" />
              Birmingham · Nottingham · Derby · Leicester · Coventry · Sheffield
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-[1.1]" style={{ fontFamily: "var(--font-family-heading)" }}>
              Your Rent.
              <span className="block text-gradient-gold">Guaranteed.</span>
            </h1>
            <p className="text-xl text-navy-200 mb-4 max-w-2xl mx-auto">
              How it will work: we would lease your property for 3-5 years, pay you a fixed rent each month and manage the tenants.
            </p>
            <p className="text-gold-400 font-bold text-lg mb-8">
              The rent is due to you even if the property is empty.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="https://calendly.com/gowads047/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 text-navy-900 font-bold rounded-xl hover:bg-gold-300 transition-all shadow-lg text-lg">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
                Book a Free 15-Min Call
              </a>
              <a href="#enquiry" className="btn-primary text-center text-lg !py-4 !px-10">
                Get a Rent Estimate →
              </a>
              <a href="https://wa.me/447415721628?text=Hi%2C%20I%27m%20a%20landlord%20interested%20in%20guaranteed%20rent.%20Can%20you%20tell%20me%20more%3F" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-[#0b2e18] font-bold rounded-xl hover:bg-green-600 transition-all shadow-lg text-base">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pain Point Banner */}
      <section className="bg-red-50 border-y border-red-200">
        <div className="container-max px-4 py-5">
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm text-red-700 font-medium text-center">
            <span>Chasing late rent?</span>
            <span>Property sitting empty?</span>
            <span>Midnight maintenance calls?</span>
            <span>Paying agent fees?</span>
            <span>Compliance headaches?</span>
          </div>
          <p className="text-center text-red-800 font-bold mt-2">Guaranteed rent is one way to pass these to someone else, for a lower rent.</p>
        </div>
      </section>

      {/* What You Get */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <div className="text-center mb-10">
            <p className="text-gold-600 font-bold text-xs uppercase tracking-widest mb-2">The Deal</p>
            <h2 className="text-3xl md:text-4xl font-extrabold text-navy-800" style={{ fontFamily: "var(--font-family-heading)" }}>Here&apos;s What You Get</h2>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: "Guaranteed Monthly Rent", desc: "A fixed amount, due on the same date each month, whether the property is occupied or not." },
              { title: "No Void Periods For You", desc: "Your rent would be due on the same date each month for the length of the lease, whether or not the property is occupied." },
              { title: "Day-to-day Management", desc: "We would find and manage tenants, do routine repairs and arrange safety checks. Structure, boiler and major electrics stay with you." },
              { title: "No Agent Fees", desc: "No tenant-find fees. No management percentage. No renewal charges. You keep the owner costs listed at the top of this page." },
              { title: "3-5 Year Lease", desc: "Long-term security. One agreement. Guaranteed income for years, not months." },
              { title: "Regular Inspections", desc: "We inspect during the lease and return the property in the condition it started in, except for fair wear and tear." },
            ].map((b) => (
              <div key={b.title} className="bg-white rounded-2xl border border-navy-100 p-6 card-hover">
                <h3 className="font-bold text-navy-800 mb-1">{b.title}</h3>
                <p className="text-sm text-navy-500">{b.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The Numbers */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <div className="text-center mb-8">
            <p className="text-gold-600 font-bold text-xs uppercase tracking-widest mb-2">The Maths</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy-800" style={{ fontFamily: "var(--font-family-heading)" }}>Worked through, with the assumptions shown</h2>
            <p className="text-navy-500 mt-2">
              Three columns, because the answer depends on which one you are comparing against. Every
              figure below is an assumption you can change, not a market average.
            </p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <caption className="sr-only">
                Annual income on a £{GR.annualMarketRent.toLocaleString("en-GB")} property: self-managing,
                using a letting agent, and on guaranteed rent
              </caption>
              <thead>
                <tr className="bg-navy-50">
                  <th scope="col" className="text-left p-3 font-semibold">Per year</th>
                  <th scope="col" className="text-left p-3 font-semibold">Self-managing</th>
                  <th scope="col" className="text-left p-3 font-semibold">Letting agent</th>
                  <th scope="col" className="text-left p-3 font-semibold text-gold-700">Guaranteed rent</th>
                </tr>
              </thead>
              <tbody>
                {[
                  [`Rent received (${money(A.monthlyMarketRent)}/month market)`, money(GR.annualMarketRent), money(GR.annualMarketRent), money(GR.annualGuaranteedRent)],
                  [`Voids (${A.voidWeeks} weeks empty)`, money(-GR.voidCost), money(-GR.voidCost), "£0"],
                  ["Maintenance and repairs", money(-GR.maintenance), money(-GR.maintenance), "£0"],
                  ["Compliance certificates", money(-GR.compliance), money(-GR.compliance), "£0"],
                  [`Tenant-find (${money(A.tenantFindFee)} over ${A.tenancyYears} years)`, money(-GR.tenantFindPerYear), money(-GR.tenantFindPerYear), "£0"],
                  [`Agent management (${Math.round(A.agentPct * 100)}%)`, "£0", money(-GR.agentFees), "£0"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-navy-100">
                    <th scope="row" className="p-3 font-medium text-navy-800 text-left">{row[0]}</th>
                    <td className="p-3 text-navy-600 tabular-nums">{row[1]}</td>
                    <td className="p-3 text-navy-600 tabular-nums">{row[2]}</td>
                    <td className="p-3 text-gold-700 font-semibold tabular-nums">{row[3]}</td>
                  </tr>
                ))}
                <tr className="bg-navy-50">
                  <th scope="row" className="p-3 font-bold text-navy-800 text-left">Net income</th>
                  <td className="p-3 font-bold text-navy-800 tabular-nums">{money(GR.selfManagingNet)}</td>
                  <td className="p-3 font-bold text-navy-800 tabular-nums">{money(GR.lettingAgentNet)}</td>
                  <td className="p-3 font-bold text-gold-700 text-lg tabular-nums">{money(GR.annualGuaranteedRent)}</td>
                </tr>
                <tr>
                  <th scope="row" className="p-3 font-bold text-navy-800 text-left">Difference vs guaranteed rent</th>
                  <td className="p-3 font-bold text-navy-700 tabular-nums">{money(GR.vsSelfManaging)}/yr better</td>
                  <td className="p-3 font-bold text-navy-700 tabular-nums">{money(GR.vsLettingAgent)}/yr better</td>
                  <td className="p-3" />
                </tr>
              </tbody>
            </table>
          </div>

          {/* The honest reading of the table above, said before the reader has
              to work it out. Against an agent the gap is real money; against
              doing it yourself it is small, and the old version of this page
              hid that by charging a self-manager an agent's 10% fee. */}
          <div className="mt-4 rounded-xl border border-navy-200 bg-white p-5">
            <p className="text-sm text-navy-700 leading-relaxed m-0">
              <strong>What that actually says.</strong> Against a letting agent, guaranteed rent is
              roughly {money(GR.vsLettingAgent)} a year better on these assumptions. Against managing
              it yourself it is about {money(GR.vsSelfManaging)} — close enough that the honest answer
              is &ldquo;similar money, far less work&rdquo; rather than &ldquo;you earn more&rdquo;.
              What you are really buying is certainty: the guaranteed column does not move if the
              property sits empty for three months. It does not cover big owner costs such as a new boiler, which
              stay with you in every column.
            </p>
          </div>

          <div className="mt-4 bg-navy-50 rounded-xl p-4 text-xs text-navy-500 space-y-1">
            <p className="font-semibold text-navy-700 mb-2">Assumptions used in this example</p>
            <p>• Market rent: {money(A.monthlyMarketRent)}/month ({money(GR.annualMarketRent)}/year)</p>
            <p>• Guaranteed rent offered: {Math.round(A.offerPct * 100)}% of market = {money(A.monthlyMarketRent * A.offerPct)}/month ({money(GR.annualGuaranteedRent)}/year)</p>
            <p>• Voids: {A.voidWeeks} weeks a year = {money(GR.voidCost)} of lost rent</p>
            <p>• Agent management: {Math.round(A.agentPct * 100)}% of rent = {money(GR.agentFees)}/year</p>
            <p>• Maintenance and repairs: {money(A.maintenance)}/year</p>
            <p>• Compliance: gas safety, EICR and EPC spread across their renewal cycles = {money(A.compliance)}/year</p>
            <p>• Tenant-find: {money(A.tenantFindFee)} once, spread over a {A.tenancyYears}-year tenancy = {money(GR.tenantFindPerYear)}/year</p>
            <p className="pt-2 italic">
              These are illustrative assumptions chosen to show the arithmetic, not surveyed averages
              — your voids, maintenance and compliance costs will differ, and the answer moves with
              them. Work yours out with the{" "}
              <Link href="/calculators/void-period" className="text-gold-600 font-semibold not-italic">void period calculator</Link>{" "}
              and the{" "}
              <Link href="/calculators/landlord-costs" className="text-gold-600 font-semibold not-italic">landlord costs calculator</Link>,
              or ask us for an estimate on your property.
            </p>
          </div>
          <div className="text-center mt-6">
            <Link href="/blog/guaranteed-rent-vs-traditional-letting" className="text-sm font-semibold text-gold-600 hover:text-gold-700 transition-colors">Read the full comparison: Guaranteed Rent vs Traditional Letting →</Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-navy-50/40">
        <div className="container-max max-w-3xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-navy-800" style={{ fontFamily: "var(--font-family-heading)" }}>How It Works</h2>
          </div>
          <div className="space-y-5">
            {[
              { step: "1", title: "Get in touch", desc: "Fill in the form below or WhatsApp us. Tell us about your property and we will reply by email." },
              { step: "2", title: "Free property visit", desc: "When we start, we visit your property — no cost, no obligation. We assess the condition and rental potential." },
              { step: "3", title: "Receive your offer", desc: "You get a written offer. Take advice, check with your lender and insurer, and take as long as you need." },
              { step: "4", title: "Sign the lease", desc: "If you accept, the lease says when rent starts and what happens if either side breaks it." },
            ].map((s) => (
              <div key={s.step} className="flex gap-5 items-start">
                <div className="flex-shrink-0 w-12 h-12 gradient-navy rounded-2xl flex items-center justify-center shadow-md">
                  <span className="text-gold-400 font-extrabold text-lg">{s.step}</span>
                </div>
                <div>
                  <h3 className="font-bold text-navy-800 text-lg">{s.title}</h3>
                  <p className="text-sm text-navy-500 mt-0.5">{s.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="section-padding gradient-navy">
        <div className="container-max text-center">
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-3" style={{ fontFamily: "var(--font-family-heading)" }}>Areas We Plan to Cover</h2>
          <p className="text-navy-200 text-sm mb-8">We plan to start in these areas.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
            {[
              { city: "Birmingham", areas: "Edgbaston, Erdington, Handsworth, Small Heath, Sparkhill, Aston, Kings Heath, Moseley, and all B postcodes", href: "/guaranteed-rent/birmingham" },
              { city: "Nottingham", areas: "Hyson Green, Sneinton, Radford, Bulwell, Bestwood, Lenton, Beeston, Carlton, and all NG postcodes", href: "/guaranteed-rent/nottingham" },
              { city: "Derby", areas: "Normanton, Pear Tree, Chaddesden, Spondon, Littleover, Alvaston, Chellaston, and all DE postcodes", href: "/guaranteed-rent/derby" },
              { city: "Leicester", areas: "Highfields, Evington, Belgrave, Braunstone, Beaumont Leys, Aylestone, North Evington, and all LE postcodes", href: "/guaranteed-rent/leicester" },
              { city: "Coventry", areas: "Foleshill, Stoke, Hillfields, Radford, Tile Hill, Wood End, Binley, Earlsdon, and all CV postcodes", href: "/guaranteed-rent/coventry" },
              { city: "Sheffield", areas: "Burngreave, Firth Park, Hillsborough, Walkley, Crookes, Heeley, Meersbrook, and all S postcodes", href: "/guaranteed-rent/sheffield" },
            ].map((c) => (
              <Link key={c.city} href={c.href} className="glass rounded-2xl p-6 text-left hover:bg-white/10 transition-all block">
                <h3 className="font-extrabold text-gold-400 text-xl mb-2" style={{ fontFamily: "var(--font-family-heading)" }}>{c.city}</h3>
                <p className="text-sm text-navy-200 mb-2">{c.areas}</p>
                <span className="text-xs font-semibold text-gold-400">View {c.city} details →</span>
              </Link>
            ))}
          </div>
          {/* Expansion waitlist */}
          <div className="mt-10 max-w-xl mx-auto glass rounded-2xl p-6 text-center">
            <p className="text-xs font-bold text-gold-400 uppercase tracking-widest mb-2">Coming Soon</p>
            <h3 className="text-lg font-extrabold text-white mb-2" style={{ fontFamily: "var(--font-family-heading)" }}>Outside the Midlands?</h3>
            <p className="text-sm text-navy-200 mb-4">Tell us where your property is and we will let you know if we start there.</p>
            <a href={`https://wa.me/447415721628?text=${encodeURIComponent("Hi, I'm interested in guaranteed rent for my property but I'm outside the Midlands. I'd like to be added to your expansion waitlist.")}`}
              target="_blank" rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold-500 hover:bg-gold-400 text-navy-900 font-bold text-sm px-6 py-3 rounded-xl transition-colors">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Join the waitlist on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* FAQs with Schema */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <FAQList faqs={guaranteedRentFaqs} />

          {/* The questions that stop a lease, answered on their own pages.
              /mortgage-lender was linked from nowhere but its sibling — a
              page written to be found needs the hub pointing at it. */}
          <div className="mt-10 pt-8 border-t border-navy-100">
            <h2 className="text-xl font-extrabold text-navy-800 mb-4" style={{ fontFamily: "var(--font-family-heading)" }}>Before you sign</h2>
            <ul className="space-y-2">
              <li>
                <Link href="/guaranteed-rent/mortgage-lender" className="text-gold-600 font-semibold">Will my mortgage lender allow guaranteed rent?</Link>
                <span className="text-navy-500 text-sm"> — what consent to let means, and what to ask for in writing.</span>
              </li>
              <li>
                <Link href="/guaranteed-rent/insurance" className="text-gold-600 font-semibold">Will my insurer allow guaranteed rent?</Link>
                <span className="text-navy-500 text-sm"> — why a company let needs telling, and what to say.</span>
              </li>
              <li>
                <Link href="/guaranteed-rent/vs-letting-agent" className="text-gold-600 font-semibold">Guaranteed rent vs a letting agent — which pays more?</Link>
                <span className="text-navy-500 text-sm"> — the same property, both ways, with the assumptions shown.</span>
              </li>
              <li>
                <Link href="/landlords/non-resident-landlord-scheme" className="text-gold-600 font-semibold">Living abroad? Apply to HMRC before you sign.</Link>
                <span className="text-navy-500 text-sm"> — under the Non-resident Landlord Scheme a company leasing your property has to deduct tax unless you are approved to be paid gross.</span>
              </li>
              <li>
                <Link href="/blog/is-guaranteed-rent-a-scam" className="text-gold-600 font-semibold">Is guaranteed rent a scam?</Link>
                <span className="text-navy-500 text-sm"> — the questions to ask any company, including us.</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Instant Quote Widget */}
      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl">
          <div className="text-center mb-8">
            <p className="text-gold-600 font-bold text-xs uppercase tracking-widest mb-2">Try it now</p>
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy-800" style={{ fontFamily: "var(--font-family-heading)" }}>
              See an Example Figure
            </h2>
            <p className="text-navy-500 text-sm mt-2">2 questions. Instant estimate. No sign-up needed.</p>
          </div>
          <GRQuoteWidget />
        </div>
      </section>

      {/* Enquiry Form */}
      <section id="enquiry" className="section-padding bg-navy-50/40">
        <div className="container-max max-w-2xl">
          <div className="text-center mb-8">
            <h2 className="text-2xl md:text-3xl font-extrabold text-navy-800" style={{ fontFamily: "var(--font-family-heading)" }}>Register Your Interest</h2>
            <p className="text-navy-500 text-sm mt-2">Tell us about your property, or ask a question first.</p>
          </div>

          {/* Dual contact CTA */}
          <div className="grid sm:grid-cols-2 gap-3 mb-6">
            <a href="https://calendly.com/gowads047/30min" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 px-6 py-5 bg-navy-800 text-white font-bold rounded-2xl hover:bg-navy-700 transition-all shadow-xl hover:-translate-y-1 text-center group">
              <svg className="w-7 h-7 text-gold-400" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
              <span className="text-base">Book a Free 15-Min Call</span>
              <span className="text-xs text-navy-300 font-normal">Pick a time that suits you</span>
            </a>
            <a href="https://wa.me/447415721628?text=Hi%2C%20I%27m%20a%20landlord%20interested%20in%20guaranteed%20rent.%20Can%20you%20tell%20me%20more%3F" target="_blank" rel="noopener noreferrer"
              className="flex flex-col items-center gap-2 px-6 py-5 bg-green-500 text-[#0b2e18] font-bold rounded-2xl hover:bg-green-600 transition-all shadow-xl hover:-translate-y-1 text-center">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              <span className="text-base">Message on WhatsApp</span>
              <span className="text-xs text-[#0b2e18]/85 font-normal">Ask us a question</span>
            </a>
          </div>

          <p className="text-navy-400 text-xs text-center mb-4">— or fill in the form and we&apos;ll contact you —</p>

          <EnquiryForm />
        </div>
      </section>

      {/* Final urgency CTA */}
      <section className="gradient-navy py-12">
        <div className="container-max max-w-2xl text-center px-4">
          <p className="text-gold-400 font-bold text-sm mb-2">Interested?</p>
          <h2 className="text-2xl md:text-3xl font-extrabold text-white mb-4" style={{ fontFamily: "var(--font-family-heading)" }}>Ask us how it would work for your property.</h2>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href="https://calendly.com/gowads047/30min" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gold-400 text-navy-900 font-bold rounded-xl hover:bg-gold-300 transition-all shadow-lg">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" /></svg>
              Book a Free Call
            </a>
            <a href="#enquiry" className="btn-primary !py-4 !px-8">Register interest →</a>
            <a href="https://wa.me/447415721628?text=Hi%2C%20I%27m%20interested%20in%20guaranteed%20rent%20for%20my%20property." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-green-500 text-[#0b2e18] font-bold rounded-xl hover:bg-green-600 transition-all">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              WhatsApp
            </a>
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl">
          <Disclaimer type="general" />
        </div>
      </section>
    </>
  );
}



