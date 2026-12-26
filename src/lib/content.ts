export const heroScenes = [
  {
    headline: [
      "Prime Market Solutions",
      "for traders who want",
      "clarity over noise",
    ],
    body: [
      "Professional signals and structured learning.",
      "Forex, Gold, and related market guidance.",
      "Built for a process you can actually follow.",
    ],
  },
  {
    headline: [
      "Clear trading signals",
      "structure and context",
      "and a defined process",
    ],
    body: [
      "Entry, stop, and target with market structure.",
      "Guidance across active global sessions.",
      "Research only. Trading involves risk of loss.",
    ],
  },
  {
    headline: [
      "Structured learning",
      "from the basics",
      "to advanced practice",
    ],
    body: [
      "20 days of sessions, then 1 year of support.",
      "Build a routine you can actually follow.",
      "Ask questions without pressure or promises.",
    ],
  },
] as const;

export const markets = [
  "Forex",
  "Gold",
  "Silver",
  "Crude Oil",
  "Equities",
  "Indices",
  "Commodities",
  "Global Sessions",
] as const;

export const stats = [
  { value: 20, suffix: "", label: "Days of structured learning" },
  { value: 1, suffix: " Year", label: "Continued learning support" },
  { value: 4, suffix: "", label: "Signal membership options" },
  { value: 2, suffix: "", label: "Clear learning pathways" },
] as const;

export const services = [
  {
    slug: "signals",
    href: "/signals",
    title: "Signal Service",
    eyebrow: "Market guidance",
    description:
      "Professional trading signals and market guidance designed to support a more disciplined trading journey.",
    icon: "signals" as const,
  },
  {
    slug: "learning",
    href: "/learning",
    title: "Trading Education",
    eyebrow: "Structured learning",
    description:
      "Basic and Basic-to-Advanced learning packages with 20 days of sessions and one year of assistance.",
    icon: "learning" as const,
  },
  {
    slug: "research",
    href: "/services",
    title: "Market Research",
    eyebrow: "Clear context",
    description:
      "Research-led commentary across Forex, Gold, and related markets, focused on process rather than noise.",
    icon: "research" as const,
  },
] as const;

export const whyUs = [
  {
    title: "Clear trade context",
    description:
      "Signals are framed with structure, so you can understand the idea instead of chasing random alerts.",
    icon: "target" as const,
  },
  {
    title: "Education first",
    description:
      "Learning packages cover the foundation, with an advanced path for traders who want a complete curriculum.",
    icon: "book" as const,
  },
  {
    title: "Continued support",
    description:
      "Every learning package includes one year of assistance after the 20-day learning window.",
    icon: "support" as const,
  },
  {
    title: "Session awareness",
    description:
      "Market guidance is built around active global sessions, not isolated screenshots after the move.",
    icon: "globe" as const,
  },
  {
    title: "Risk-aware process",
    description:
      "We emphasise planning, invalidation, and capital protection. Trading still involves risk of loss.",
    icon: "shield" as const,
  },
  {
    title: "Human conversation",
    description:
      "Ask questions about the process, packages, or learning path. We reply with education, never guarantees.",
    icon: "chat" as const,
  },
] as const;

export const processSteps = [
  {
    step: "01",
    title: "Understand the market",
    description:
      "Start with structure, trend, and the conditions that make a setup worth considering.",
  },
  {
    step: "02",
    title: "Choose your path",
    description:
      "Select a signal membership, a learning package, or both, depending on how you prefer to work.",
  },
  {
    step: "03",
    title: "Follow a process",
    description:
      "Use defined guidance and education to build consistency instead of reacting to every headline.",
  },
  {
    step: "04",
    title: "Review and refine",
    description:
      "Stay supported, ask questions, and keep improving your market judgment over time.",
  },
] as const;

export const marketCards = [
  {
    title: "Forex",
    pair: "Major & cross pairs",
    description:
      "Currency markets move with rates, data, and session flow. We focus on structure and timing.",
  },
  {
    title: "Gold",
    pair: "XAU/USD",
    description:
      "Gold remains a core market for many traders. Guidance is built around levels, momentum, and risk.",
  },
  {
    title: "Commodities",
    pair: "Silver & Crude Oil",
    description:
      "Energy and metals can move quickly. Context and defined invalidation matter more than volume.",
  },
  {
    title: "Equities & Indices",
    pair: "Global risk tone",
    description:
      "Index and equity context helps frame broader market conditions around your trading plan.",
  },
] as const;

export const testimonials = [
  {
    quote:
      "The learning path is organised. I finally understood why a level matters before I considered acting on it.",
    name: "Rahul M.",
    role: "Learning member",
  },
  {
    quote:
      "Signals arrived with enough context to stay patient. The communication feels professional and consistent.",
    name: "Aisha K.",
    role: "Signal member",
  },
  {
    quote:
      "The support after the 20-day course made the difference. Questions were answered without pressure.",
    name: "Daniel R.",
    role: "Advanced learner",
  },
] as const;

export const faqs = [
  {
    question: "What do I receive with a Signal Service package?",
    answer:
      "You receive professional trading signals and market guidance for the selected duration: 1 month, 3 months, 6 months, or 1 year. The service is designed to support your trading journey with clearer structure.",
  },
  {
    question: "How long is the learning programme?",
    answer:
      "Both learning packages include 20 days of learning sessions. After the course window, you continue to receive 1 year of assistance and support.",
  },
  {
    question: "What is the difference between the two learning packages?",
    answer:
      "The Basic Learning Package covers complete basic trading education for $499. The Basic to Advanced Learning Package covers complete trading education from basic to advanced for $1,100. Both include 20 days of sessions and 1 year of support.",
  },
  {
    question: "Do you guarantee profits?",
    answer:
      "No. Markets involve risk, and no package, signal, or course can guarantee results. Our work is educational and research-oriented.",
  },
  {
    question: "Do I need prior trading experience?",
    answer:
      "The Basic Learning Package is designed for people building a foundation. Signal packages are more useful if you already understand basic market mechanics and risk.",
  },
  {
    question: "Are prices in USD?",
    answer:
      "Yes. Signal packages are $299, $699, $1,100, and $1,500. Learning packages are $499 and $1,100.",
  },
] as const;

export const learningCurriculum = {
  basic: [
    "Market structure and terminology",
    "Reading charts with a simple process",
    "Support, resistance, and trend context",
    "Risk awareness and position discipline",
    "How to review a trade idea",
  ],
  advanced: [
    "Everything in the Basic pathway",
    "Multi-timeframe market reading",
    "Setup selection and invalidation",
    "Trade management principles",
    "Building a personal trading routine",
  ],
} as const;
