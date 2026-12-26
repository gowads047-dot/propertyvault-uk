import type { Metadata } from "next";
import { CookiePreferences } from "@/components/legal/CookiePreferences";

export const metadata: Metadata = {
  title: "Cookie Policy — PropertyVault UK",
  description: "PropertyVault UK cookie policy. What cookies we use, why we use them, and how to manage your cookie preferences.",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/cookies/" },
  openGraph: {
    title: "Cookie Policy — PropertyVault UK",
    description: "PropertyVault UK cookie policy. What cookies we use, why we use them, and how to manage your cookie preferences.",
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/cookies/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/opengraph-image/", width: 1200, height: 630, alt: "PropertyVault UK" }],
  },
  twitter: { card: "summary_large_image", title: "Cookie Policy — PropertyVault UK", description: "PropertyVault UK cookie policy. What cookies we use, why we use them, and how to manage your cookie preferences." },
};

export default function CookiesPage() {
  return (
    <>
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-max px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Cookie Policy</h1>
          <p className="text-navy-200 text-sm">Last updated: 26 December 2026</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl prose-sm text-navy-600 leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Your choice</h2>
            <p>You can change this at any time. Rejecting also deletes the analytics cookies and link details already on this device.</p>
            <div className="mt-4"><CookiePreferences /></div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">What this page covers</h2>
            <p>Cookies are small files a website keeps on your device. Websites can also use your browser&apos;s own storage. The law (the Privacy and Electronic Communications Regulations 2003) treats both the same, so both are listed here. We ask before using anything that is not needed for something you asked for, apart from the simple visit counts explained below.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Only if you allow analytics</h2>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-navy-50"><th scope="col" className="text-left p-3 font-semibold">Name</th><th scope="col" className="text-left p-3 font-semibold">What it does</th><th scope="col" className="text-left p-3 font-semibold">How long</th></tr></thead>
                <tbody>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>_ga</code></td><td className="p-3">Google Analytics cookie. Gives your browser a random number so that repeat visits can be counted</td><td className="p-3">Up to 2 years</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>_ga_*</code></td><td className="p-3">Google Analytics cookie. Keeps track of a visit</td><td className="p-3">Up to 2 years</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>pv_attribution</code></td><td className="p-3">Browser storage. Remembers the campaign link or website that brought you here and the first page you saw. Sent to us only if you send a form</td><td className="p-3">90 days</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-2">Google receives the pages you view, your approximate location and your device type. This is not anonymous, because the random number is the same on each visit. We have switched off Google&apos;s advertising features.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Needed for something you asked for</h2>
            <p>These are kept in your browser&apos;s storage, not in cookies. They stay until you clear them.</p>
            <div className="overflow-x-auto mt-3">
              <table className="w-full text-sm border-collapse">
                <thead><tr className="bg-navy-50"><th scope="col" className="text-left p-3 font-semibold">Name</th><th scope="col" className="text-left p-3 font-semibold">What it does</th></tr></thead>
                <tbody>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>cookie_consent</code></td><td className="p-3">Remembers the choice you made on this page</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>sb-…-auth-token</code></td><td className="p-3">Keeps you signed in to Rentura, Makan, the Academy or the tenant portal</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>pv_vault_token</code></td><td className="p-3">Lets you return to a property you saved without an account</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>theme</code></td><td className="p-3">Remembers light or dark mode</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>makan-lang</code></td><td className="p-3">Remembers English or Arabic on Makan</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3"><code>newsletter_dismissed</code></td><td className="p-3">Remembers that you closed the sign-up box</td></tr>
                  <tr className="border-b border-navy-100"><td className="p-3">Rentura checklist progress</td><td className="p-3">Remembers your progress on the Renters&apos; Rights checklist</td></tr>
                </tbody>
              </table>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Visit counts without cookies</h2>
            <p>Our host, Vercel, counts page views and measures page speed so that we can improve the Site. It stores nothing on your device and does not follow you to other websites. The law lets us do this without asking first, as long as you can object. <strong>To object, press &ldquo;Reject analytics&rdquo; above</strong> and we stop counting your visits from this browser.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Advertising</h2>
            <p>We do not use advertising cookies, and we do not share your browsing with advertisers.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Other websites</h2>
            <p>Stripe&apos;s checkout, Calendly and WhatsApp open on their own websites and have their own cookie policies. If Cloudflare&apos;s &ldquo;are you human&rdquo; check appears on a form, it may store what it needs to do that check.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Contact</h2>
            <p>Questions? Email info@propertyvaultuk.co.uk. If we start using something new, we will list it here and ask you again where the law requires it.</p>
          </div>
        </div>
      </section>
    </>
  );
}

