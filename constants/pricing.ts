import { PricingPlan } from "@/types";

export const PRICING_PLANS: PricingPlan[] = [
  {
    tier: "free",
    name: "Free",
    tagline: "Get started with the basics",
    monthlyPrice: 0,
    yearlyPrice: 0,
    highlighted: false,
    features: [
      "5 practice sessions / month",
      "1 CV template",
      "Basic feedback",
      "Community support",
    ],
  },
  {
    tier: "pro",
    name: "Pro",
    tagline: "Everything you need to get hired",
    monthlyPrice: 14.99,
    yearlyPrice: 119.99,
    highlighted: true,
    features: [
      "Unlimited practice sessions",
      "Unlimited CV exports",
      "Advanced AI feedback",
      "All CV templates",
      "Priority support",
    ],
  },
  {
    tier: "teams",
    name: "Teams",
    tagline: "For bootcamps & career centers",
    monthlyPrice: 49.99,
    yearlyPrice: 479.99,
    highlighted: false,
    features: [
      "Everything in Pro",
      "Shared workspace",
      "Recruitment tools",
      "Team analytics",
      "Dedicated success manager",
    ],
  },
];

export const PLAN_COMPARISON = [
  { label: "Practice sessions", free: "5 / month", pro: "Unlimited", teams: "Unlimited" },
  { label: "CV templates", free: "1", pro: "All", teams: "All" },
  { label: "AI feedback", free: "Basic", pro: "Advanced", teams: "Advanced" },
  { label: "PDF exports", free: "1 / month", pro: "Unlimited", teams: "Unlimited" },
  { label: "Priority support", free: false, pro: true, teams: true },
  { label: "Team analytics", free: false, pro: false, teams: true },
  { label: "Recruitment tools", free: false, pro: false, teams: true },
];
