/**
 * Who runs the site.
 *
 * UK law (E-Commerce Regulations 2002 reg 6, Companies Act 2006 s.1202, UK
 * GDPR art 13) needs the owner's legal name and address on the site. Nobody
 * has confirmed them yet, so they are empty and never guessed: the pages show
 * a marked gap, and next.config.ts stops a production build until both are
 * filled in.
 *
 * If a limited company runs it, also give its number, registered office and
 * where it is registered.
 */
export const BUSINESS = {
  /** The person's or company's legal name. */
  legalName: "",
  /** A postal address where legal papers can be served. It becomes public. */
  address: "",
  /** ICO registration number. Leave empty if exempt or not yet registered. */
  icoNumber: "",
  /** For example "Registered in England and Wales, company number 01234567". */
  companyDetails: "",
};

export function missingBusinessDetails(b: Pick<typeof BUSINESS, "legalName" | "address"> = BUSINESS): string[] {
  return (["legalName", "address"] as const).filter(k => !b[k].trim());
}

export const OWNER_NAME = BUSINESS.legalName || "[OWNER'S LEGAL NAME: TO CONFIRM]";
export const OWNER_ADDRESS = BUSINESS.address || "[POSTAL ADDRESS: TO CONFIRM]";
