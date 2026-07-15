import { PlanTier } from "./user";

export type BillingCycle = "monthly" | "yearly";

export interface PlanFeature {
  label: string;
  free: boolean | string;
  pro: boolean | string;
  teams: boolean | string;
}

export interface PricingPlan {
  tier: PlanTier;
  name: string;
  tagline: string;
  monthlyPrice: number;
  yearlyPrice: number;
  highlighted: boolean;
  features: string[];
}
