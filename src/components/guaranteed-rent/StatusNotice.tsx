/**
 * What the guaranteed-rent pages must say before anything else: the service is
 * not running yet, and what the word "guaranteed" does not cover. One copy, so
 * the pages cannot disagree.
 */
export function StatusNotice() {
  return (
    <section aria-label="About this service" className="bg-white border-b border-navy-200">
      <div className="container-max px-4 py-5 text-sm text-navy-700 leading-relaxed">
        <p><strong>We are still setting this service up and are not taking on properties yet.</strong> These pages explain how it will work. You can register your interest, and nothing here is an offer.</p>
        <p className="mt-2"><strong>What to know first:</strong> &ldquo;guaranteed&rdquo; means we would owe you the rent under the lease. It is not insurance, so it depends on us being able to pay. You would still pay for the structure, the boiler, major electrical work and buildings insurance. You would need consent from your mortgage lender, your insurer and, for a leasehold, usually the freeholder.</p>
      </div>
    </section>
  );
}
