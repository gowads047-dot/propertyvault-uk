import type { Metadata } from "next";
import Link from "@/components/ui/Link";
import { FAQList } from "@/components/seo/FAQList";

const DESC =
  "We have no customer reviews to show yet. How we will handle reviews, and what you can check for yourself first.";

export const metadata: Metadata = {
  title: "Reviews of PropertyVault UK",
  description: DESC,
  keywords: "PropertyVault UK references, guaranteed rent landlord reference, speak to a landlord",
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/reviews/" },
  openGraph: {
    title: "Reviews of PropertyVault UK",
    description: DESC,
    type: "website",
    url: "https://www.propertyvaultuk.co.uk/reviews/",
    siteName: "PropertyVault UK",
    images: [{ url: "https://www.propertyvaultuk.co.uk/opengraph-image/", width: 1200, height: 630, alt: "PropertyVault UK" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Reviews of PropertyVault UK",
    description: DESC,
  },
};

const faqs = [
  {
    q: "Why are there no reviews here?",
    a: "Because we do not have any yet. We will only show a review from a real customer who has agreed to it, and we will say how we checked it.",
  },
  {
    q: "Do you pay for reviews?",
    a: "No. We will not pay for a good review, write one ourselves or hide a bad one.",
  },
  {
    q: "What can I check for myself?",
    a: "Rentura has a 30-day free trial, and the calculators and guides are free, so you can judge them before you pay. The footer of every page says who runs the site.",
  },
];

export default function ReviewsPage() {
  return (
    <>
      <section className="gradient-navy py-12 md:py-16">
        <div className="container-max px-4">
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">Reviews</h1>
          <p className="text-navy-200">We have no customer reviews to show yet.</p>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-max max-w-3xl px-4 text-navy-600 leading-relaxed">
          <p>Used something on this site? Tell us how it went, good or bad, on the <Link href="/contact" className="text-gold-600 font-semibold underline">contact page</Link>.</p>
          <div className="mt-8"><FAQList faqs={faqs} /></div>
        </div>
      </section>
    </>
  );
}
