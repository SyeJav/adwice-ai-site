export const adwicePlans = [
  {
    id: "plan_01",
    publish: true,
    label: "Search Ads",
    description: "Capture people actively searching",
    monthlyPlatformFees: { USD: 29, EUR: 29, INR: 2999 },
    default_budget: { USD: 5, EUR: 5, INR: 150 },
  },
  {
    id: "plan_02",
    publish: true,
    label: "Social Ads",
    description: "Create demand on Facebook & Instagram",
    monthlyPlatformFees: { USD: 29, EUR: 29, INR: 2999 },
    default_budget: { USD: 5, EUR: 5, INR: 150 },
  },
  {
    id: "plan_03",
    publish: true,
    label: "Pro",
    description:
      "Capture demand on Search and Social Market. Get full access to GBP and Social Media",
    monthlyPlatformFees: { USD: 49, EUR: 49, INR: 4999 },
    default_budget: { USD: 10, EUR: 10, INR: 300 },
  },
  {
    id: "plan_04",
    publish: false,
    label: "Social Media Plus",
    description: "We manage your Social Media and free Meta Ads for 5 days",
    monthlyPlatformFees: { USD: 49, EUR: 49, INR: 4999 },
    default_budget: { USD: 0, EUR: 0, INR: 0 },
  },
] as const;

export type AdwicePlanId = (typeof adwicePlans)[number]["id"];

export const publishedAdwicePlans = adwicePlans.filter(
  ({ publish }) => publish,
);
