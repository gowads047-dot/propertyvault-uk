import Link from "@/components/ui/Link";
import { AREA_CITIES, areaSlug } from "@/lib/areas";
import { BUSINESS, OWNER_ADDRESS, OWNER_NAME } from "@/lib/business";

/**
 * The footer sits on all 225 pages, so what it omits is omitted site-wide.
 *
 * It used to carry a lone one-item "Makan" column and no link at all to Vault,
 * Ask, or any of the entry points — the two flagship tools and the three pages
 * the platform is organised around were absent from every page's footer. It now
 * mirrors the nav, so the same structure holds top and bottom.
 */
const sections = [
  { title: "Buy", links: [
    { href: "/vault", label: "Vault a Property" },
    { href: "/ask", label: "Ask PropertyVault" },
    { href: "/buy", label: "How Buying Works" },
    { href: "/sold-prices", label: "Sold Prices" },
    { href: "/areas", label: "Area Guides" },
  ]},
  { title: "Landlords", links: [
    { href: "/landlords", label: "Compliance Checklist" },
    { href: "/rentura", label: "Rentura" },
    { href: "/templates", label: "Templates" },
    { href: "/hmo-hub", label: "HMO Hub" },
    { href: "/calculators", label: "Calculators" },
  ]},
  { title: "Services", links: [
    { href: "/services", label: "All Services" },
    { href: "/guaranteed-rent", label: "Guaranteed Rent" },
    { href: "/find-agent", label: "Find a Professional" },
    { href: "/trades", label: "Find a Trade" },
    { href: "/valuation", label: "Free Valuation" },
  ]},
  { title: "Learn", links: [
    { href: "/blog", label: "Blog" },
    { href: "/property-investing", label: "Investing" },
    { href: "/mortgages", label: "Mortgages" },
    { href: "/property-tax", label: "Tax" },
    { href: "/glossary", label: "Glossary" },
    { href: "/property-law", label: "Property Law" },
    { href: "/property-finance", label: "Property Finance" },
    { href: "/market-insights", label: "Market Insights" },
    { href: "/case-studies", label: "Case Studies" },
    { href: "/property-news", label: "What Changed" },
    { href: "/makan", label: "Makan" },
  ]},
  // FAQ, References, Complaints and Accessibility were reachable only by
  // typing the URL — in the sitemap, but linked from nowhere. A crawler
  // treats an unlinked page as unimportant, and a reader cannot find it.
  { title: "Company", links: [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact" },
    { href: "/faq", label: "FAQ" },
    { href: "/reviews", label: "References" },
    { href: "/complaints", label: "Complaints" },
    { href: "/accessibility", label: "Accessibility" },
    { href: "/privacy", label: "Privacy" },
    { href: "/cookies", label: "Cookies" },
    { href: "/refunds", label: "Cancellation & Refunds" },
    { href: "/terms", label: "Terms" },
    { href: "/disclaimer", label: "Disclaimer" },
  ]},
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-navy-100/50">
      <div className="container-max px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-7 h-7 bg-navy-800 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xs">P</span>
              </div>
              <span className="font-bold text-navy-800 text-sm">PropertyVault</span>
            </div>
            <p className="text-xs text-navy-400 leading-relaxed">One place for everything property — check it, buy it, let it, manage it.</p>
          </div>
          {/* Column labels are <p>, not <h4>. As headings they sat under
              whatever the page's last <h2> was and skipped a level on every
              page — and on pages with no <h2> at all, straight from the <h1>.
              A nav label is not a section of the document. */}
          {sections.map((s) => (
            <div key={s.title}>
              <p className="font-semibold text-navy-800 text-xs uppercase tracking-wider mb-3">{s.title}</p>
              <ul className="space-y-2">
                {s.links.map((link) => (
                  <li key={link.href}><Link href={link.href} className="text-sm text-navy-400 hover:text-navy-800 transition-colors">{link.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <div className="border-t border-navy-100/50">
        <div className="container-max px-4 py-6">
          <p className="font-semibold text-navy-800 text-xs uppercase tracking-wider mb-3">
            Area guides
          </p>
          <ul className="flex flex-wrap gap-x-4 gap-y-2 list-none p-0 m-0">
            {AREA_CITIES.map(city => (
              <li key={city}>
                <Link href={`/areas/${areaSlug(city)}`}
                      className="text-sm text-navy-400 hover:text-navy-800 transition-colors">
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-navy-100/50">
        <div className="container-max px-4 py-4 flex flex-col md:flex-row justify-between items-center gap-2 text-xs text-navy-400">
          <span>
            &copy; {new Date().getFullYear()} PropertyVault UK, a trading name of {OWNER_NAME}, {OWNER_ADDRESS}.
            {BUSINESS.companyDetails && ` ${BUSINESS.companyDetails}.`}
          </span>
          <span>Educational content only. Not financial, legal, or tax advice.</span>
        </div>
      </div>
    </footer>
  );
}
