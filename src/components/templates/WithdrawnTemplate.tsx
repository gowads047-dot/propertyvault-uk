import Link from "@/components/ui/Link";

export const OFFICIAL_FORMS =
  "https://www.gov.uk/guidance/assured-tenancy-forms-for-privately-rented-properties-from-1-may-2026";

/**
 * Shown in place of a template that no longer matches the law. The old page
 * file is kept, unrendered, so it can be corrected and put back after a
 * solicitor has checked it.
 */
export function WithdrawnTemplate({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="section-padding bg-white">
      <div className="container-max max-w-3xl px-4 text-navy-600 leading-relaxed space-y-4">
        <h1 className="text-3xl font-bold text-navy-800">{title}</h1>
        <p><strong>We have taken our template down.</strong> The law for private lets in England changed on 1 May 2026 and our old version no longer matched it. If you downloaded it, please do not use it.</p>
        {children}
        <p>For advice on your own case, speak to a solicitor. Tenants can get free help from Shelter or Citizens Advice.</p>
        <p className="flex flex-wrap gap-3 pt-2">
          <a href={OFFICIAL_FORMS} className="btn-primary">Official forms on GOV.UK</a>
          <Link href="/templates" className="btn-outline">Our other templates</Link>
        </p>
      </div>
    </section>
  );
}
