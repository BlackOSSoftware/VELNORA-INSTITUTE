export const siteConfig = {
  name: "Prime Market Solutions",
  shortName: "PMS",
  legalName: "Prime Market Solutions",
  tagline: "Market research, trading signals, and structured learning.",
  description:
    "Prime Market Solutions helps traders and learners navigate Forex, Gold, and global markets with disciplined research, clear signal packages, and structured trading education.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://primemarketsolutions.com",
  locale: "en_US",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hello@primemarketsolutions.com",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "+918120019689",
  whatsapp: process.env.NEXT_PUBLIC_WHATSAPP ?? "918120019689",
  address: "Global desk · Education and research only",
} as const;

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/signals", label: "Signals" },
  { href: "/learning", label: "Learning" },
  
  { href: "/contact", label: "Contact" },
] as const;

export const legalLinks = [
  { href: "/disclaimer", label: "Risk Disclaimer" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
  { href: "/refund", label: "Refund Policy" },
] as const;

export function whatsappHref(message?: string) {
  const number = siteConfig.whatsapp.replace(/\D/g, "");
  if (!number) return "/contact";
  const text = encodeURIComponent(
    message ?? "Hi Prime Market Solutions, I would like to know more.",
  );
  return `https://wa.me/${number}?text=${text}`;
}
