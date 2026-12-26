import type { Metadata } from "next";
import { BusinessIdentity } from "@/components/legal/BusinessIdentity";
import Link from "@/components/ui/Link";

export const metadata: Metadata = {
  title: "Cancellation and Refund Policy — PropertyVault UK",
  description: "How to cancel a Rentura subscription, your 14-day right to cancel, and when you get a refund.",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/refunds/" },
  openGraph: {
    title: "Cancellation and Refund Policy — PropertyVault UK",
    description: "How to cancel a Rentura subscription, your 14-day right to cancel, and when you get a refund.",
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/refunds/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/opengraph-image/", width: 1200, height: 630, alt: "PropertyVault UK" }],
  },
  twitter: { card: "summary_large_image", title: "Cancellation and Refund Policy — PropertyVault UK", description: "How to cancel a Rentura subscription, your 14-day right to cancel, and when you get a refund." },
};

export default function RefundsPage() {
  return (
    <>
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-max px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Cancellation and Refund Policy</h1>
          <p className="text-navy-200 text-sm">Last updated: 26 December 2026</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-4xl prose-sm text-navy-600 leading-relaxed space-y-8">
          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">In short</h2>
            <ul className="list-disc pl-6 space-y-1 mt-2">
              <li>Everything on PropertyVault is free except Rentura, which costs £9.99 a month after a 30-day free trial.</li>
              <li>Cancel during the trial and you pay nothing.</li>
              <li>Cancel within 14 days of your first payment and we refund it in full.</li>
              <li>You can cancel online at any time. We do not ask for a reason.</li>
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">How to cancel</h2>
            <p>Sign in to Rentura, open Settings and choose &ldquo;Cancel via billing portal&rdquo;. You can also email info@propertyvaultuk.co.uk from the address on your account, or write to us. Any clear message is enough. We will reply to confirm if you email or write to us.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Your 14-day right to cancel</h2>
            <p>If you are a consumer, the law lets you cancel an online contract within 14 days of making it. Your free trial is longer than this, so you will not have paid anything in that time.</p>
            <p className="mt-2"><strong>We give you a second 14 days.</strong> It starts the day after the free trial ends. If you cancel in that time, we refund your first payment in full. This applies to every Rentura customer, whether you signed up as a consumer or a business.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Cancelling later</h2>
            <p>No more payments are taken. You keep access until the end of the month you paid for, and for 30 days after that. We do not normally refund part of a month, unless something was wrong with the service.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">If something is wrong with the service</h2>
            <p>If Rentura is faulty, not as described or not provided with reasonable care, tell us. We will put it right within a reasonable time at no cost to you. If we cannot, you may be entitled to some or all of your money back. These are your legal rights under the Consumer Rights Act 2015, and nothing on this page limits them.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">How refunds are paid</h2>
            <p>We refund the card you paid with, without a fee, as soon as we can and no later than 14 days after you cancel or we agree the refund. If you were charged by mistake, tell us and we will refund the mistake in full.</p>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Cancellation form</h2>
            <p>You do not have to use this form. If it helps, copy it into an email:</p>
            <div className="mt-3 rounded-xl border border-navy-200 bg-navy-50 p-5">
              <p>To: PropertyVault UK, info@propertyvaultuk.co.uk</p>
              <p className="mt-2">I give notice that I cancel my contract for the supply of the following service: Rentura subscription.</p>
              <p className="mt-2">Ordered on:<br />Name:<br />Address:<br />Email on the account:<br />Date:</p>
            </div>
          </div>

          <div>
            <h2 className="text-xl font-bold text-navy-800 mb-3">Contact</h2>
            <BusinessIdentity />
            <p className="mt-2">If you are unhappy with our answer, see our <Link href="/complaints" className="text-gold-600 font-semibold underline">complaints process</Link>.</p>
          </div>
        </div>
      </section>
    </>
  );
}

