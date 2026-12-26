import type { Metadata } from "next";
import { BusinessIdentity } from "@/components/legal/BusinessIdentity";
import Link from "@/components/ui/Link";

export const metadata: Metadata = {
  title: "Privacy Policy — PropertyVault UK",
  description: "PropertyVault UK privacy policy. How we collect, use, store, and protect your personal data under UK GDPR and the Data Protection Act 2018.",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/privacy/" },
  openGraph: {
    title: "Privacy Policy — PropertyVault UK",
    description: "PropertyVault UK privacy policy. How we collect, use, store, and protect your personal data under UK GDPR and the Data Protection Act 2018.",
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/privacy/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/opengraph-image/", width: 1200, height: 630, alt: "PropertyVault UK" }],
  },
  twitter: { card: "summary_large_image", title: "Privacy Policy — PropertyVault UK", description: "PropertyVault UK privacy policy. How we collect, use, store, and protect your personal data under UK GDPR and the Data Protection Act 2018." },
};

export default function PrivacyPage() {
  return (
    <>
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-max px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Privacy Policy</h1>
          <p className="text-navy-200 text-sm">Last updated: 26 December 2026</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl prose-sm text-navy-600 leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">1. Who is responsible for your data</h2>
            <p>This policy covers propertyvaultuk.co.uk, including Rentura, Makan, the Vault, Ask PropertyVault and the tenant portal. We decide how the personal data described here is used, so we are its &ldquo;controller&rdquo; under UK data protection law. The one exception is tenant records that a landlord keeps in Rentura: see section 4.</p>
            <BusinessIdentity />
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">2. What we collect and why</h2>
            <p>We only ask for what we need. Fields marked optional can be left empty.</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Enquiries</strong> (contact, guaranteed rent, property listing and service forms): your name, email, message and, depending on the form, your phone number and details of the property. We use these to answer you. Lawful basis: steps you asked for before a contract, or our legitimate interest in replying.</li>
              <li><strong>Email sign-ups:</strong> your name, email and, if you tell us, what kind of user you are. We send the one starter pack email you asked for. If we ever want to send more, we will ask you first. Lawful basis: your consent.</li>
              <li><strong>Accounts</strong> (Rentura, Makan, Vault, Academy): your name, email, password and, for Rentura and Makan, a phone number if you give one. Your password is stored by our sign-in provider in hashed form; we cannot read it. Lawful basis: our contract with you.</li>
              <li><strong>Rentura records:</strong> what you enter about your properties, tenancies, mortgages, income, expenses, contacts, repairs and documents. Lawful basis: our contract with you.</li>
              <li><strong>Payments:</strong> Stripe takes card payments. We never see your full card number. We keep the Stripe customer reference, subscription status and dates. Lawful basis: contract, and our legal duty to keep tax records.</li>
              <li><strong>Makan:</strong> listings, photos, contact details you choose to show, messages, enquiries, move-in dates and &ldquo;wanted&rdquo; requests. Listings are public. Please do not put health or support details about another person in a request. Lawful basis: our contract with you.</li>
              <li><strong>Vault and property searches:</strong> the postcode or address you search and any property you save. Lawful basis: providing the tool you asked for.</li>
              <li><strong>Questions to our AI tools:</strong> what you type or upload, and in Rentura the records needed to answer. See section 5. Lawful basis: our contract with you, or our legitimate interest in providing the tool.</li>
              <li><strong>Security and faults:</strong> your IP address, used to limit repeated requests and stop abuse, and error reports with the page, the error and your browser type. Lawful basis: our legitimate interest in keeping the Site safe and working.</li>
              <li><strong>Visit counts:</strong> pages viewed, approximate location, device type and page speed, counted by Vercel without cookies. If you press &ldquo;Reject analytics&rdquo; on our <Link href="/cookies" className="text-gold-600 font-semibold underline">Cookie Policy</Link> page, we stop. Lawful basis: our legitimate interest in knowing which pages are used.</li>
              <li><strong>Google Analytics and the link that brought you here:</strong> only if you allow analytics. If you then send a form, the link details go with it. Lawful basis: your consent.</li>
            </ul>
            <p className="mt-2">We do not make decisions about you by automated means alone that have a legal or similarly significant effect.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">3. Where we get data that you did not give us</h2>
            <p>A landlord may invite you to the tenant portal, which gives us your name, email and the address of your home. A landlord may also record you in Rentura. For property pages we use public sources such as HM Land Registry, the EPC register and postcode data.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">4. If you are a tenant</h2>
            <p>Your landlord decides what goes into their Rentura account about you. This can include your contact details, rent and arrears, tenancy dates, right to rent checks and documents. For those records your landlord is the controller and we store them on the landlord&apos;s instructions. Ask your landlord first to see, correct or delete them. If you cannot reach your landlord, contact us and we will pass your request on.</p>
            <p className="mt-2">For your own portal sign-in, we are the controller. Repair reports, photos and messages you send through the portal are shared with your landlord.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">5. Who we share data with</h2>
            <p>We do not sell your data and we do not share it for advertising. These companies process it for us:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Vercel</strong>: website hosting, visit counts and page-speed readings</li>
              <li><strong>Supabase</strong>: database, sign-in and file storage</li>
              <li><strong>Stripe</strong>: card payments</li>
              <li><strong>Resend</strong>: sending email</li>
              <li><strong>Anthropic</strong>: the AI model behind Ask PropertyVault, the Rentura and tenant assistants and document reading. What you type or upload is sent to it to produce the answer</li>
              <li><strong>Google</strong>: analytics, only if you allow it</li>
              <li><strong>Cloudflare</strong>: a check that forms are sent by a person, where it is switched on</li>
            </ul>
            <p className="mt-2">If you choose to message us on WhatsApp or book a call through Calendly, those companies handle your details under their own policies. We may also share data with our accountant or legal advisers, or with an authority when the law requires it.</p>
            <p className="mt-2"><strong>Outside the UK:</strong> some of these companies are based in, or can access data from, the United States and other countries. UK law allows this only with a safeguard in place, such as the UK extension to the EU–US Data Privacy Framework or contract terms approved by the ICO. Ask us which one applies to a particular company.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">6. How long we keep it</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li><strong>Enquiries:</strong> while we deal with them, and afterwards only for as long as we may need the record of what was said</li>
              <li><strong>Email sign-ups:</strong> until you unsubscribe. We then keep your address only so that we do not email you again</li>
              <li><strong>Accounts and Rentura records:</strong> while your account is open. If you ask us to delete your account, we do so within 30 days, except for records the law makes us keep</li>
              <li><strong>Vault properties saved without an account:</strong> 90 days after they were last used</li>
              <li><strong>Payment records:</strong> for as long as UK tax law requires</li>
              <li><strong>Link details, if you allow them:</strong> 90 days on your device</li>
            </ul>
            <p className="mt-2">You can ask us to delete your data sooner at any time.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">7. Your rights</h2>
            <p>You can ask us to:</p>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>give you a copy of your data</li>
              <li>correct it</li>
              <li>delete it</li>
              <li>limit how we use it</li>
              <li>give it to you, or another service, in a reusable format</li>
              <li>stop using it where we rely on legitimate interests. <strong>You can always tell us to stop using it for marketing</strong></li>
            </ul>
            <p className="mt-2">Where we rely on consent, you can withdraw it at any time. Email us to use any of these rights. It is free, and we answer within one month.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">8. Complaints about your data</h2>
            <p>Email us with &ldquo;Data complaint&rdquo; in the subject line. We will acknowledge it within 30 days, look into it without undue delay and tell you the outcome.</p>
            <p className="mt-2">You can also complain to the Information Commissioner&apos;s Office, the UK data protection regulator, at <a href="https://ico.org.uk/make-a-complaint/" className="text-gold-600 font-semibold underline">ico.org.uk/make-a-complaint</a> or on 0303 123 1113.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">9. Cookies</h2>
            <p>See our <Link href="/cookies" className="text-gold-600 font-semibold underline">Cookie Policy</Link> for what is stored on your device and how to change your choice.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">10. Children</h2>
            <p>The Site is meant for adults. We do not knowingly collect data from anyone under 18. If you think we have, please tell us and we will delete it.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">11. Security</h2>
            <p>Connections to the Site are encrypted, and signed-in records are limited to the account they belong to. Photos and files attached to a repair report are stored at long, random web addresses: anyone who is given the exact address can open the file, so do not include anything you would not want seen. Photos on Makan listings are public. No website can promise complete security. If a breach is likely to put you at high risk, we will tell you.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">12. Changes</h2>
            <p>We will update this page when what we do changes, and change the date at the top. If a change matters to you, we will email account holders before it takes effect.</p>
          </div>
        </div>
      </section>
    </>
  );
}

