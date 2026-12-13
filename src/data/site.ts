/**
 * Site-wide company details.
 * Source: smartindiarealtors.in (contact section), Dec 2026.
 * `null` hides a value or shows a "coming soon" state in the UI.
 */
export const site = {
  name: "Smart India Realtors",
  shortName: "SIR",
  tagline: "Homes & Projects",
  city: "Hyderabad",
  phone: "+91 99857 30999" as string | null,
  phoneHref: "+919985730999" as string | null,
  whatsapp: null as string | null,   // not listed on the current site — confirm before enabling
  email: "smartindiarealtors@gmail.com" as string | null,
  address: "#503, 5th Floor, AVN Residency, Whitefields, Kondapur, Hyderabad – 500081" as string | null,
  hours: "Mon – Sun, 9:30 AM – 7:30 PM" as string | null,
};

export const nav = [
  { href: "/", label: "Home" },
  { href: "/properties", label: "Explore Properties" },
  { href: "/about", label: "About Us" },
  { href: "/contact", label: "Contact" },
];

/** Services, adapted from smartindiarealtors.in. */
export const services = [
  { title: "Residential Properties", body: "Apartments, villas and gated communities across Hyderabad’s preferred neighbourhoods." },
  { title: "Commercial Spaces", body: "Offices, retail spaces and pre-leased assets for investors seeking rental income." },
  { title: "Plots & Land", body: "Open plots in growth corridors, with title and approval documents checked before we recommend them." },
  { title: "Home Loan Assistance", body: "Help comparing lenders and preparing paperwork for a smoother loan approval." },
  { title: "NRI Property Services", body: "Remote buying support — virtual walkthroughs, POA guidance and documentation help." },
  { title: "Legal & Documentation", body: "Title verification, agreement review and registration support from shortlist to possession." },
];

/** How it works, from smartindiarealtors.in. */
export const steps = [
  { n: "01", title: "Share your requirement", body: "Tell us your budget, preferred locations and must-haves in a quick call." },
  { n: "02", title: "Get a curated shortlist", body: "We compare projects and send you only the ones worth your time." },
  { n: "03", title: "Visit & negotiate", body: "Guided site visits, followed by our team negotiating on your behalf." },
  { n: "04", title: "Close with confidence", body: "Loan processing, legal checks and registration — handled end to end." },
];

/** Company figures — confirmed by Smart India Realtors (Dec 2026). */
export const stats = [
  { value: 15, suffix: "+", label: "Years of experience" },
  { value: 1200, suffix: "+", label: "Happy families" },
  { value: 150, suffix: "+", label: "Projects delivered" },
  { value: 40, suffix: "+", label: "Builder partners" },
];

/** Official channel partners — confirmed by Smart India Realtors. Names only until logo usage is approved. */
export const partners = [
  "Prestige Group",
  "Lodha Group",
  "Sobha Limited",
  "My Home Group",
  "Godrej Properties",
  "Aparna Constructions",
  "DLF Builders",
  "Ramky Estates",
];

/** Short promises shown in the hero. */
export const promises = ["RERA-approved projects", "Zero brokerage for buyers", "40+ prime locations"];

/** Callback promise used near enquiry forms. */
export const callbackPromise = "We call back within 30 minutes during working hours.";

/** Customer testimonials — confirmed genuine by Smart India Realtors. */
export const testimonials = [
  {
    quote:
      "We visited 12 projects over two months with no clarity. Smart India Realtors shortlisted 3 options in a week and negotiated a price we couldn't get ourselves. Registration was completely handled by their team.",
    name: "Ravi & Sandhya Kumar",
    detail: "Bought a 3 BHK in Kokapet",
  },
  {
    quote:
      "Buying from abroad felt risky until I found SIR. Video walkthroughs, document verification, POA guidance — everything was transparent. My plot in Shankarpally has already appreciated 20%.",
    name: "Priya Mehta",
    detail: "NRI investor, Dubai",
  },
  {
    quote:
      "What stood out was the honesty. They talked me out of a project that looked great on paper but had approval issues. That kind of advice is priceless. Six months later we moved into our dream villa.",
    name: "Venkat Rao",
    detail: "Villa buyer, Gachibowli",
  },
];

/**
 * Leadership — portrait supplied by Smart India Realtors (Dec 2026).
 * Fill in `name` and, if wanted, a `message` in his own words;
 * `null` hides the line (nothing is invented on his behalf).
 */
export const leader = {
  name: "Prashanth Davidson" as string | null,
  title: "Founder & CEO",
  photo: "ceoPortrait" as const,
  message: null as string | null,
};
