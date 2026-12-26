import type { Metadata } from "next";
import { BusinessIdentity } from "@/components/legal/BusinessIdentity";
import Link from "@/components/ui/Link";

export const metadata: Metadata = {
  title: "Terms of Use — PropertyVault UK",
  description: "The terms for using PropertyVault UK, Rentura and Makan: what we provide, prices, cancelling, and your rights.",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/terms/" },
  openGraph: {
    title: "Terms of Use — PropertyVault UK",
    description: "The terms for using PropertyVault UK, Rentura and Makan: what we provide, prices, cancelling, and your rights.",
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/terms/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/opengraph-image/", width: 1200, height: 630, alt: "PropertyVault UK" }],
  },
  twitter: { card: "summary_large_image", title: "Terms of Use — PropertyVault UK", description: "The terms for using PropertyVault UK, Rentura and Makan: what we provide, prices, cancelling, and your rights." },
};

export default function TermsPage() {
  return (
    <>
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-max px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Terms of Use</h1>
          <p className="text-navy-200 text-sm">Last updated: 26 December 2026</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl prose-sm text-navy-600 leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">1. Who we are and what these terms cover</h2>
            <p>These terms apply when you use propertyvaultuk.co.uk, including Rentura and Makan (the &ldquo;Site&rdquo;). By creating an account or paying for a plan, you make a contract with us on these terms. They do not take away any right the law gives you.</p>
            <BusinessIdentity />
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">2. General information, not professional advice</h2>
            <p>Our articles, guides, calculators, templates and AI answers are general information for England unless a page says otherwise. They are not financial, legal, tax, valuation or planning advice about your situation. We are not authorised by the Financial Conduct Authority, and we are not a law firm.</p>
            <p className="mt-2">Before you make a decision that matters, check the official source and speak to a qualified professional, such as a solicitor, an accountant, a RICS surveyor or an FCA-authorised mortgage broker.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">3. Calculators, data and AI tools</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Calculators give estimates from the figures you enter and the assumptions shown. They do not know your full circumstances.</li>
              <li>Property data comes from public sources. It can be incomplete or out of date.</li>
              <li>AI tools can be wrong. Check anything important, and check every detail before you save it or send it to someone.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">4. Case studies and examples</h2>
            <p>The case studies on this Site are made-up examples that show how the sums work. They are not real people or results. Property can fall in value and you could lose money.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">5. Your account</h2>
            <p>Give accurate details, keep your password private and tell us if you think someone else has used your account. You must be 18 or over.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">6. Rentura: price, renewal and cancelling</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Rentura has a 30-day free trial. You give your card details at the start and are not charged during the trial.</li>
              <li>After the trial it costs <strong>£9.99 a month</strong>, taken by card through Stripe every month until you cancel. There is no minimum term.</li>
              <li>You can cancel online at any time: go to Rentura, Settings, then &ldquo;Cancel via billing portal&rdquo;. You can also email us. Cancel before the trial ends and you pay nothing.</li>
              <li>After you cancel, no more payments are taken. You keep access until the end of the month you have paid for, and for 30 days after that so you can download your records.</li>
              <li>We will tell you by email at least 30 days before any price rise, so you can cancel first.</li>
            </ul>
            <p className="mt-2">Our <Link href="/refunds" className="text-gold-600 font-semibold underline">Cancellation and Refund Policy</Link> explains your right to cancel and get your money back.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">7. Tenant data that landlords put in Rentura</h2>
            <p>When you record information about tenants or other people, you are its controller and we process it for you. You must have a lawful reason to record it and must tell those people how you use it. We will:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>use it only to provide Rentura to you and as you instruct us, unless the law requires otherwise</li>
              <li>keep it confidential and use appropriate security</li>
              <li>use the suppliers listed in our <Link href="/privacy" className="text-gold-600 font-semibold underline">Privacy Policy</Link>, under contracts that protect the data, remain responsible for them, and tell you before adding or replacing one so that you can object</li>
              <li>help you answer requests from the people concerned, and help you meet your own duties on security, breaches and risk assessments</li>
              <li>tell you without undue delay if we find a breach affecting it</li>
              <li>delete it or return it to you when your account ends, whichever you ask for, unless the law makes us keep it</li>
              <li>give you the information you need to show these rules are met, and allow reasonable checks</li>
            </ul>
            <p className="mt-2">This covers names, contact details, tenancy, rent and arrears records, right to rent checks and documents about tenants, applicants, guarantors and contractors, for as long as your account is open.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">8. Makan listings and messages</h2>
            <p>Makan is a place to advertise and find homes. We are not a party to any tenancy, and we do not check every listing or person. View a property, and check who you are dealing with, before you pay anything. If you list a property, your listing must be true, lawful and not discriminatory, and you must have the right to let it and to use the photos.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">9. What you must not do</h2>
            <p>Do not use the Site to break the law, mislead or harass anyone, share someone else&apos;s personal details without a lawful reason, upload anything you have no right to use, or try to break or overload the Site. We may remove content or close an account that does this. Unless it is urgent, we will tell you why first and give you a chance to respond.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">10. Our content and yours</h2>
            <p>We own our text, design and software, or have permission to use them. You may link to our pages, quote short parts with credit, and use our templates and calculators for your own properties. You keep ownership of what you upload. You let us store and show it only as needed to run the service.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">11. Our responsibility to you</h2>
            <p><strong>We never exclude or limit</strong> liability for death or personal injury caused by our negligence, for fraud, or for anything else the law does not allow us to exclude.</p>
            <p className="mt-2"><strong>If you are a consumer</strong>, paid services must be provided with reasonable care and skill, and digital content must be as described, fit for purpose and of satisfactory quality. If they are not, you have the legal rights in the Consumer Rights Act 2015. We are responsible for loss that you suffer as a foreseeable result of us breaking these terms or failing to use reasonable care.</p>
            <p className="mt-2"><strong>If you use the Site for a business</strong>, we are not liable for lost profit, lost business or indirect loss, and our total liability in any 12 months is limited to the greater of £100 and what you paid us in that time.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">12. Other websites</h2>
            <p>We link to other websites that we do not control. We do not receive a commission from the links on this Site. If that changes, we will say so next to the link.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">13. Changes to these terms</h2>
            <p>We may update these terms when the law or our services change. If you have an account, we will email you at least 30 days before a change that affects you, and you can cancel before it starts.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">14. The law and complaints</h2>
            <p>The law of England and Wales applies. If you are a consumer living in Scotland or Northern Ireland, you can also bring a claim in your local courts and keep the protection of your local law. If something has gone wrong, please try our <Link href="/complaints" className="text-gold-600 font-semibold underline">complaints process</Link> first. You do not have to use it before going to court.</p>
          </div>
        </div>
      </section>
    </>
  );
}

