import type { Metadata } from "next";
import { WithdrawnTemplate } from "@/components/templates/WithdrawnTemplate";
import { ogImages } from "@/lib/site";

const TITLE = "Section 8 Notice: Use the Official Form 3A";
const DESC = "Our old Section 8 template has been withdrawn. Private landlords in England now use the official Form 3A from GOV.UK.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: "https://www.propertyvaultuk.co.uk/templates/section-8-notice/" },
  openGraph: { title: TITLE, description: DESC, type: "website", url: "https://www.propertyvaultuk.co.uk/templates/section-8-notice/", siteName: "PropertyVault UK", images: ogImages(TITLE) },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC },
};

/** The old generator in page.tsx is deliberately not rendered. */
export default function Layout() {
  return (
    <WithdrawnTemplate title="Section 8 notice: use Form 3A">
      <p>To ask a tenant to leave, a private landlord in England must use the official <strong>Form 3A</strong>. The reasons you can use and the notice periods have changed too. For example, the main rent arrears reason now needs at least 3 months of arrears and 4 weeks of notice. A notice on the wrong form may not be valid.</p>
    </WithdrawnTemplate>
  );
}
