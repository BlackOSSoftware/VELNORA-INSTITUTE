export type PackageKind = "signal" | "learning";

export type MarketPackage = {
  id: string;
  kind: PackageKind;
  name: string;
  duration: string;
  price: number;
  period: string;
  featured?: boolean;
  badge?: string;
  summary: string;
  features: string[];
};

export const signalPackages: MarketPackage[] = [
  {
    id: "signal-1m",
    kind: "signal",
    name: "1 Month",
    duration: "1 Month",
    price: 499,
    period: "month",
    summary: "A focused start for traders who want professional signals and market guidance.",
    features: [
      "Professional trading signals",
      "Clear market guidance",
      "Defined entry, stop, and target context",
      "Support for your trading journey",
    ],
  },
  {
    id: "signal-3m",
    kind: "signal",
    name: "3 Months",
    duration: "3 Months",
    price: 1200,
    period: "3 months",
    featured: true,
    badge: "Most popular",
    summary: "A stronger runway to follow the desk through multiple market cycles.",
    features: [
      "Everything in the 1 Month package",
      "Extended signal coverage",
      "Ongoing market guidance",
      "Better value than monthly renewal",
    ],
  },
  {
    id: "signal-6m",
    kind: "signal",
    name: "6 Months",
    duration: "6 Months",
    price: 1900,
    period: "6 months",
    summary: "A half-year membership for traders building a more consistent process.",
    features: [
      "Professional trading signals",
      "Market guidance across sessions",
      "Structured follow-through",
      "Priority package savings",
    ],
  },
  {
    id: "signal-1y",
    kind: "signal",
    name: "1 Year",
    duration: "1 Year",
    price: 2999,
    period: "year",
    badge: "Best value",
    summary: "The complete annual signal experience with the strongest overall value.",
    features: [
      "Full-year signal access",
      "Professional market guidance",
      "Longer-term process support",
      "Maximum savings versus shorter plans",
    ],
  },
];

export const learningPackages: MarketPackage[] = [
  {
    id: "learn-basic",
    kind: "learning",
    name: "Basic Learning Package",
    duration: "20 Days",
    price: 499,
    period: "course",
    summary: "Complete basic trading education with 20 days of learning sessions.",
    features: [
      "Complete Basic Trading Education",
      "20 Days of Learning Sessions",
      "1 Year of Assistance & Support",
    ],
  },
  {
    id: "learn-advanced",
    kind: "learning",
    name: "Basic to Advanced Learning Package",
    duration: "20 Days",
    price: 1100,
    period: "course",
    featured: true,
    badge: "Complete path",
    summary: "A full education journey from foundation skills to advanced market application.",
    features: [
      "Complete Trading Education from Basic to Advanced",
      "20 Days of Learning Sessions",
      "1 Year of Assistance & Support",
    ],
  },
];

export const allPackages = [...signalPackages, ...learningPackages];

export function formatUsd(amount: number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(amount);
}
