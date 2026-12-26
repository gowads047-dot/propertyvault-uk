import type { Metadata } from "next";
import { WithdrawnTemplate } from "@/components/templates/WithdrawnTemplate";
import { ogImages } from "@/lib/site";

const TITLE = "Rent Increase Notice: Use the Official Form 4A";
const DESC = "Our old Section 13 template has been withdrawn. Private landlords in England now use the official Form 4A from GOV.UK.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/templates/section-13-notice/" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://www.propertyvaultuk.co.uk/templates/section-13-notice/", siteName: "PropertyVault UK", images: ogImages(TITLE) },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

/** The old generator in page.tsx is deliberately not rendered. */
export default function Layout() {
  return (
    <WithdrawnTemplate title="Rent increase notice: use Form 4A">
      <p>To raise the rent, a private landlord in England must use the official <strong>Form 4A</strong>. The rent can go up once a year at most, with at least 2 months of notice, and the tenant can challenge it at a tribunal.</p>
    </WithdrawnTemplate>
  );
}
