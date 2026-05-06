export type PricingPlan = {
  name: string;
  price: string;
  description: string;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
  highlighted?: boolean;
};

export const pricingPlans: PricingPlan[] = [
  {
    name: "Free Diagnostic",
    price: "Free",
    description: "A focused starting point for adults who need to identify their most important gaps.",
    features: [
      "Exam and target score setup",
      "Mock diagnostic flow",
      "Initial weakness snapshot",
      "Basic recommended focus area",
    ],
    ctaLabel: "Start diagnostic",
    ctaHref: "/diagnostic",
  },
  {
    name: "Score Coach",
    price: "$29/month",
    description: "A guided monthly plan for repeated practice, feedback, and targeted score improvement signals.",
    features: [
      "Daily fix plan",
      "Mistake bank",
      "Writing and speaking feedback prompts",
      "Progress tracking mock views",
      "Weekly readiness estimate",
    ],
    ctaLabel: "Choose Score Coach",
    ctaHref: "/diagnostic",
    highlighted: true,
  },
  {
    name: "Exam Readiness Pro",
    price: "$99/report",
    description: "A deeper readiness report before booking or rebooking a high-stakes exam.",
    features: [
      "Detailed gap analysis report",
      "Pass probability estimate",
      "Priority remediation plan",
      "Mistake pattern summary",
      "Booking readiness guidance",
    ],
    ctaLabel: "View readiness sample",
    ctaHref: "/results",
  },
];

export const comparisonFeatures = [
  {
    feature: "Exam setup and target score",
    free: true,
    coach: true,
    pro: true,
  },
  {
    feature: "Weakness map",
    free: "Basic",
    coach: "Full",
    pro: "Full report",
  },
  {
    feature: "Daily fix plan",
    free: false,
    coach: true,
    pro: true,
  },
  {
    feature: "Readiness estimate",
    free: false,
    coach: "Weekly",
    pro: "Report-based",
  },
  {
    feature: "Mistake bank",
    free: false,
    coach: true,
    pro: true,
  },
] as const;
