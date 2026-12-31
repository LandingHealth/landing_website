export const navigation: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Product", href: "/product" },
  { label: "Getting Started", href: "/getting-started" },
  { label: "Security", href: "/security" },
];

export const demoHref = "https://calendly.com/landinghealth";

export const demo = { heading: "See how Landing would work at your clinic" } as const;

export const linkedinHref = "https://www.linkedin.com/company/landinghealth/posts/?feedView=all";
export const contactEmail = "pragat@getlandinghealth.com";
export const contactHref = `mailto:${contactEmail}`;
export const patientSupportEmail = "evan@getlandinghealth.com";
export const patientSupportPhone = { label: "(314) 691-1165", href: "tel:+13146911165" } as const;

const patientPages: readonly string[] = ["/patient-privacy", "/patient-terms", "/support"];
const isOneOf = (pages: readonly string[]) => (pathname: string) => pages.includes(pathname.replace(/\/+$/, ""));
export const isPatientPage = isOneOf(patientPages);
// The patient privacy policy links to /privacy, so a patient can open it from the phone app.
export const isUntrackedPage = isOneOf([...patientPages, "/privacy"]);

export type Announcement = { text: string; shortText: string; href: string; action: string };

export const announcement: Announcement | null = {
  text: "Know a clinic that would love Landing? Refer them and earn $500.",
  shortText: "Refer a clinic, earn $500",
  href: "/referral",
  action: "How it works",
};

type FooterLink = { label: string; href: string };
type FooterLinkRows = { pages: ReadonlyArray<FooterLink>; contact: ReadonlyArray<FooterLink> };

// The footer's two rows: the site pages, then the contact links, which share a row with the copyright line.
export const footerLinks: FooterLinkRows = {
  pages: [
    { label: "Product", href: "/product" },
    { label: "Getting Started", href: "/getting-started" },
    { label: "Security", href: "/security" },
    { label: "Support", href: "/support" },
    { label: "Careers", href: "/careers" },
    { label: "Referral", href: "/referral" },
    { label: "Privacy", href: "/privacy" },
    { label: "Patient Privacy", href: "/patient-privacy" },
  ],
  contact: [
    { label: "Email", href: contactHref },
    { label: "LinkedIn", href: linkedinHref },
  ],
};

export const patientFooterLinks: FooterLinkRows = {
  pages: [
    { label: "Support", href: "/support" },
    { label: "Patient Privacy", href: "/patient-privacy" },
    { label: "Patient Terms", href: "/patient-terms" },
  ],
  contact: [{ label: "Email", href: `mailto:${patientSupportEmail}` }],
};

const buttonBase =
  "inline-flex items-center justify-center rounded-[4px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2";

export const button = {
  primary: `${buttonBase} bg-accent text-accent-foreground hover:bg-accent-hover active:bg-deep focus-visible:outline-focus`,
  secondary: `${buttonBase} bg-tint-strong text-ink hover:bg-tint-hover focus-visible:outline-focus`,
} as const;

export const buttonSize = {
  md: "h-10 px-5 text-base",
  sm: "h-9 px-4 text-[15px]",
} as const;

export type ButtonSize = keyof typeof buttonSize;
export type ButtonVariant = keyof typeof button;

export const gutter = "px-4 sm:px-10 lg:px-20";
export const container = `mx-auto w-full max-w-[1440px] ${gutter}`;
export const sectionPad = "py-16 lg:py-20";
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus";

export const type = {
  display: "font-medium text-[clamp(4rem,2.4rem+6.5vw,8rem)] leading-[0.9] tracking-[-0.03em] tabular-nums",
  // The home headline sits on three set lines. Both sizes keep its longest line, 8.8em wide, inside the text column.
  hero: "font-medium text-[min(10vw,3.75rem)] leading-[0.98] tracking-[-0.025em] lg:text-[clamp(2.75rem,-0.75rem+5.4vw,4.125rem)]",
  h1: "font-medium text-[clamp(2.5rem,1.6rem+3vw,3.75rem)] leading-[1] tracking-[-0.02em] text-balance",
  h2: "font-medium text-[clamp(2rem,1.5rem+1.6vw,2.5rem)] leading-[1.1] tracking-[-0.015em] text-balance",
  h3: "font-medium text-2xl leading-[1.2] tracking-[-0.01em]",
  lead: "text-lg leading-[1.35] text-slate sm:text-xl sm:leading-[1.2]",
  body: "max-w-prose text-base leading-[1.45] text-slate",
  label: "text-[13px] font-medium leading-[1.3]",
  small: "text-[15px]",
  caption: "text-[13px]",
} as const;
