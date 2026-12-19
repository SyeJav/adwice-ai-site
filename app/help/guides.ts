import { publishedAdwicePlans } from "../../config/adwice-plans";
import { email } from "../seo";

const feeRanges = (["USD", "EUR", "INR"] as const).map((currency) => {
  const fees = publishedAdwicePlans.map(({ monthlyPlatformFees }) => monthlyPlatformFees[currency]);
  const min = Math.min(...fees);
  const max = Math.max(...fees);
  const format = new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US");
  return min === max
    ? `${currency} ${format.format(min)}`
    : `${currency} ${format.format(min)}–${format.format(max)}`;
}).join(", ");
const usdFees = new Intl.ListFormat("en").format(
  publishedAdwicePlans.map(({ label, monthlyPlatformFees }) => `${monthlyPlatformFees.USD} for ${label}`),
);
const published = "2026-12-19";

type Guide = {
  slug: string;
  title: string;
  question: string;
  description: string;
  answer: string;
  heading: string;
  details: string[];
  faq: { question: string; answer: string }[];
  date: string;
  serviceLink: string;
  serviceLabel: string;
};

export const guides: Guide[] = [
  {
    slug: "online-advertising-cost",
    title: "How Much Do Online Ads Cost?",
    question: "How much do online ads cost with Adwice?",
    description: "Learn about Adwice monthly platform fees and how to budget for ad spend separately.",
    answer: `Online ads with Adwice have two costs: the monthly platform fee and the budget you spend on Google Ads or Meta Ads. ${publishedAdwicePlans.length ? `Current monthly platform fees by currency are ${feeRanges}.` : "No campaign plans are currently available."} Your ad spend is billed separately.`,
    heading: "How to budget for online advertising costs",
    details: [
      ...(usdFees ? [`Monthly platform fees in USD are ${usdFees}. The campaign planner shows fees and any applicable tax in your selected currency.`] : []),
      "Start with the channel that fits your goal. In the planner, select a plan and adjust the ad budget to see how media spend and the platform fee affect your estimated total.",
    ],
    faq: [
      { question: "Does the Adwice fee include ad spend?", answer: "Ad spend goes to the selected advertising platform. Adwice bills its platform fee separately." },
      { question: "Where can I see my estimated total?", answer: "Select a currency, plan, and ad budget in the Adwice campaign planner." },
    ],
    date: published,
    serviceLink: "/#planner",
    serviceLabel: "Check fees in the campaign planner",
  },
  {
    slug: "choose-advertising-platform",
    title: "Which Advertising Platform Should You Choose?",
    question: "Which advertising platform should a small business choose?",
    description: "Choose an advertising platform by matching your objective, audience, and budget to a first campaign you can measure.",
    answer: "Choose an advertising platform based on what you want customers to do and how they find businesses like yours. Google Search is a sensible first test when people already search for your offer. Meta can suit an offer you can show visually. Give your first campaign one clear goal.",
    heading: "How to choose an advertising platform for your goal",
    details: [
      "Decide which result matters most, such as a phone call, a qualified enquiry, or a purchase. Make sure your landing page gives visitors a clear way to take that action.",
      "Write down where you want to reach customers, the budget you can sustain, and the ad materials you can prepare. Choose the channel that fits those constraints and check which results become real enquiries or sales.",
    ],
    faq: [
      { question: "Should I start on both platforms?", answer: "If your budget or time is limited, starting on one platform can make it easier to see which ads and messages produce useful results." },
      { question: "What should I prepare before choosing?", answer: "Gather your target locations, offer, budget, and the page or contact method you want people to use." },
    ],
    date: published,
    serviceLink: "/platform#platforms",
    serviceLabel: "See the advertising platforms Adwice supports",
  },
  {
    slug: "google-ads-launch-time",
    title: "How Long Do Google Ads Take to Go Live?",
    question: "How long do Google Ads take to go live?",
    description: "See how long publishing through Adwice takes and when Google reviews your ads before they can start showing.",
    answer: "Publishing an approved campaign through Adwice takes less than five minutes. When your Google Ads can start showing depends on when Google completes its ad review. Have your goal, budget, target locations, and landing page ready so you can review and approve the campaign when the draft is available.",
    heading: "What affects how long Google Ads take to launch",
    details: [
      "Check that your landing page works on mobile and reflects the offer in the ad. Have any assets and business details needed for the campaign ready for review.",
      "Once the ads begin to run, check that your calls, enquiries, or sales can be measured. Give yourself enough data to judge how the campaign is performing.",
    ],
    faq: [
      { question: "Can I review my campaign before launch?", answer: "Adwice lets you review the campaign draft before you approve it for launch." },
      { question: "When can I judge results?", answer: "Review results once the campaign has produced enough relevant activity to assess the conversion you care about. Timing depends on demand, budget, and tracking." },
    ],
    date: published,
    serviceLink: "/platform#platforms",
    serviceLabel: "Explore Google Ads on Adwice",
  },
  {
    slug: "what-advertising-includes",
    title: "What Does Adwice Advertising Include?",
    question: "What does Adwice advertising include?",
    description: "See what Adwice includes for Google Ads and Meta Ads, from campaign preparation and review to optimization and reporting.",
    answer: "Adwice advertising includes tools to prepare campaigns for Google Ads and Meta Ads, review ads, and follow campaign performance. Which channels you can use depends on your plan. Before choosing, check which campaign features you need, then confirm your goal, budget, and how you want to measure results.",
    heading: "What campaign setup and reporting include",
    details: [
      "Start by sharing what you sell, where you want to reach customers, and the action you want them to take. Adwice helps draft campaign content and targeting for you to review.",
      "After launch, use reporting to follow the results that matter to your business. The platform page describes campaign creation, targeting, optimization, and reporting.",
    ],
    faq: [
      { question: "Do I need my own ad account to get started?", answer: "You can get started through Adwice without setting up your own Google Ads or Meta Ads account." },
      { question: "Which plan supports both channels?", answer: "The Pro plan covers Search and Social Ads. Check the campaign planner for the current plan details." },
    ],
    date: published,
    serviceLink: "/platform#features",
    serviceLabel: "See Adwice campaign features",
  },
  {
    slug: "where-adwice-serves",
    title: "Worldwide Online Advertising for Businesses",
    question: "Where does Adwice offer online advertising for businesses?",
    description: "Find out how to plan online advertising with Adwice worldwide and what to check before targeting a new country or region.",
    answer: "Adwice offers online advertising for businesses worldwide through its digital marketing platform. Start with the country or region where you want to reach customers, then decide whether Google Ads or Meta Ads suits your goal. If you have a specific market or language in mind, ask Adwice about your campaign.",
    heading: "Planning online advertising for businesses across regions",
    details: [
      "List the places you can serve and the languages your customers use. Check whether your landing page, pricing, and enquiry process make sense for visitors in each target market.",
      "Share those locations with Adwice when you plan the campaign. Ad platform rules, placement availability, and audience size can affect which settings work for a market.",
    ],
    faq: [
      { question: "Can I focus on a particular market?", answer: "Share the locations where you want your ads to show. Targeting options depend on the platform and campaign type." },
      { question: "Can I meet with Adwice?", answer: "Adwice can meet customers in person where available or arrange a call on Google Meet. Contact us to discuss what works for your location." },
      { question: "How can I ask about my market?", answer: `Email ${email} or use either phone number in the site footer.` },
    ],
    date: published,
    serviceLink: "/platform#platforms",
    serviceLabel: "See the Adwice advertising platform",
  },
  {
    slug: "google-ads-vs-meta-ads",
    title: "Google Ads vs. Meta Ads",
    question: "Google Ads vs. Meta Ads: what is the difference?",
    description: "Compare Google Search ads with Meta ads on Facebook and Instagram by placement, audience, creative, and campaign measurement.",
    answer: "Google Ads can reach people who are already searching for what you sell, while Meta Ads can introduce your offer to people browsing Facebook or Instagram. For a first test, compare the search demand for your offer with the visual materials you have and the action you want customers to take.",
    heading: "Google Ads vs. Meta Ads by placement and creative",
    details: [
      "On Google Search, people see ads alongside search results. Clear ad copy and a page that matches the search are a good starting point. Google Ads also offers placements beyond Search.",
      "On Meta, people can see ads in placements such as Facebook or Instagram feeds and Stories. Images and video help show how the offer works. Compare the channels using a shared business result, such as the cost of a qualified enquiry.",
    ],
    faq: [
      { question: "Can I use Google Ads and Meta Ads together?", answer: "Yes. You can give each channel a clear role and compare how it contributes to your business goal." },
      { question: "Which platform costs less?", answer: "Compare actual spend against qualified leads or sales. Costs depend on the audience, competition, offer, and campaign settings." },
    ],
    date: published,
    serviceLink: "/platform#platforms",
    serviceLabel: "Compare Google Ads and Meta Ads on Adwice",
  },
];
