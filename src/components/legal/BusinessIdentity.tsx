import { BUSINESS, OWNER_ADDRESS, OWNER_NAME } from "@/lib/business";
import { CONTACT_EMAIL } from "@/lib/site";

/** The owner's name and contact details, the same on every policy page. */
export function BusinessIdentity() {
  return (
    <p className="mt-2">
      <strong>Who we are:</strong> {OWNER_NAME}, trading as PropertyVault UK (also Rentura and Makan)<br />
      <strong>Address:</strong> {OWNER_ADDRESS}<br />
      {BUSINESS.companyDetails && <>{BUSINESS.companyDetails}<br /></>}
      {BUSINESS.icoNumber && <><strong>ICO registration:</strong> {BUSINESS.icoNumber}<br /></>}
      <strong>Email:</strong> <a href={`mailto:${CONTACT_EMAIL}`} className="text-gold-600 font-semibold underline">{CONTACT_EMAIL}</a>
    </p>
  );
}
