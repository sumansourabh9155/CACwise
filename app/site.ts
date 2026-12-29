/**
 * One place for the facts that appear all over the site.
 * Fill in the empty strings before you publish: anything left empty is hidden
 * (links) or shown as a placeholder (calendar), never as a dead link.
 */
export const site = {
  name: "CACwise",
  url: "https://www.cacwise.com",
  email: "hello@cacwise.com",
  /** Shown as written; phoneHref is what a tap dials */
  phone: "+91 95235 33329",
  phoneHref: "tel:+919523533329",
  /** Opens a WhatsApp chat with the number above */
  whatsapp: "https://wa.me/919523533329",
  /** Full link, e.g. https://www.linkedin.com/company/cacwise */
  linkedin: "",
  /** Founder's own LinkedIn profile, used on the About page */
  founderLinkedin: "",
  /** Calendly event link, e.g. https://calendly.com/cacwise/audit-call */
  bookingUrl: process.env.NEXT_PUBLIC_CALENDLY_URL ?? "https://calendly.com/cacwise/30min",
  /** Google Tag Manager container ID */
  gtmId: "GTM-PZ832W4B",
  /** Where every "Talk to expert" button goes */
  auditHref: "/book-call",
};

/** The give-back programme: change here and it updates everywhere. */
export const offer = {
  spots: 3,
  spotsText: "3 no-fee project places this month",
  period: "90 days",
};
