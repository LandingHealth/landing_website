export const navigation: ReadonlyArray<{ label: string; href: string }> = [
  { label: "Product", href: "/product" },
  { label: "Getting Started", href: "/getting-started" },
  { label: "Resources", href: "/resources" },
];

export const demoHref = "https://calendly.com/landinghealth";
export const flyerHref = "/landing-clinic-flyer.pdf";

export const demo = { heading: "Monitor home exercise and get paid for the monitoring in one system" } as const;

export const ehrNames = ["Jane", "WebPT", "Prompt", "Raintree"] as const;

export const linkedinHref = "https://www.linkedin.com/company/landinghealth/posts/?feedView=all";
export const contactEmail = "pragat@getlandinghealth.com";
export const contactHref = `mailto:${contactEmail}`;

export type Announcement = { text: string; shortText: string; href: string; action: string };

export const announcement: Announcement | null = {
  text: "Know a clinic that would love Landing? Refer them and earn $500.",
  shortText: "Refer a clinic, earn $500",
  href: "/referral",
  action: "How it works",
};

type FooterLink = { label: string; href: string };

// The footer's two rows: the site pages, then the contact links, which share a row with the copyright line.
export const footerLinks: { pages: ReadonlyArray<FooterLink>; contact: ReadonlyArray<FooterLink> } = {
  pages: [
    { label: "Product", href: "/product" },
    { label: "Getting Started", href: "/getting-started" },
    { label: "Resources", href: "/resources" },
    { label: "Careers", href: "/careers" },
    { label: "Referral", href: "/referral" },
    { label: "Security", href: "/security" },
    { label: "Privacy", href: "/privacy" },
  ],
  contact: [
    { label: "Email", href: contactHref },
    { label: "LinkedIn", href: linkedinHref },
  ],
};

const buttonBase =
  "inline-flex items-center justify-center rounded-[4px] font-medium whitespace-nowrap transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2";

export const button = {
  primary: `${buttonBase} bg-accent text-accent-foreground hover:bg-accent-hover focus-visible:outline-attention`,
  secondary: `${buttonBase} bg-sky text-navy hover:bg-sky-hover focus-visible:outline-attention`,
  onDark: `${buttonBase} bg-white/10 text-white ring-1 ring-inset ring-white/25 hover:bg-white/20 focus-visible:outline-white`,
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
export const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-attention";

export const type = {
  display: "font-medium text-[clamp(4rem,2.4rem+6.5vw,8rem)] leading-[0.9] tracking-[-0.03em] tabular-nums",
  revealFigure: "font-medium text-[clamp(4rem,1.6rem+4.9vw,6rem)] leading-[0.9] tracking-[-0.03em] tabular-nums",
  rowFigure: "font-medium text-[2.5rem] leading-none tracking-[-0.02em] tabular-nums",
  // The home headline sits on three set lines. Both sizes keep its longest line, 8.8em wide, inside the text column.
  hero: "font-medium text-[min(10vw,3.75rem)] leading-[0.98] tracking-[-0.025em] lg:text-[clamp(2.75rem,-0.75rem+5.4vw,4.125rem)]",
  h1: "font-medium text-[clamp(2.5rem,1.6rem+3vw,3.75rem)] leading-[1] tracking-[-0.02em] text-balance",
  h2: "font-medium text-[clamp(2rem,1.5rem+1.6vw,2.5rem)] leading-[1.1] tracking-[-0.015em] text-balance",
  h3: "font-medium text-2xl leading-[1.2] tracking-[-0.01em]",
  lead: "text-lg leading-[1.35] text-slate sm:text-xl sm:leading-[1.2]",
  leadOnDark: "text-lg leading-[1.35] text-white/85 sm:text-xl sm:leading-[1.2]",
  body: "max-w-prose text-base leading-[1.45] text-slate",
  bodyOnDark: "max-w-prose text-base leading-[1.45] text-white/85",
  label: "text-[13px] font-medium leading-[1.3]",
  prose: "text-base leading-[1.6] sm:text-[17px]",
  small: "text-[15px]",
  caption: "text-[13px]",
} as const;
