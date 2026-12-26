import type { Metadata } from "next";
import { WithdrawnTemplate } from "@/components/templates/WithdrawnTemplate";
import { ogImages } from "@/lib/site";

const TITLE = "Tenancy Agreements in England After 1 May 2026";
const DESC = "Our old tenancy agreement template has been withdrawn. What changed for private lets in England on 1 May 2026, and where to find the official guidance.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/templates/ast/" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://www.propertyvaultuk.co.uk/templates/ast/", siteName: "PropertyVault UK", images: ogImages(TITLE) },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

/** The old generator in page.tsx is deliberately not rendered. */
export default function Layout() {
  return (
    <WithdrawnTemplate title="Tenancy agreements in England">
      <p>New private tenancies are now rolling, with no fixed end date. A new agreement must include certain written information set by the government. Check the current requirements on GOV.UK, or ask a solicitor or landlord association for an up-to-date agreement.</p>
    </WithdrawnTemplate>
  );
}
