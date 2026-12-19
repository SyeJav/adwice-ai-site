import type { Metadata } from "next";

export const origin = "https://myadwice.com";
export const businessName = "Adwice";
export const summary = "Adwice is a digital marketing platform for small and midsize businesses worldwide, focused on online advertising with Google Ads and Meta Ads.";
export const email = "care@myadwice.com";
export const phones = ["+46761889848", "+917011410689"] as const;
// TODO: Confirm operating days and the time zone for 09:00 to 18:00.
export const contactHours = "09:00 to 18:00";
// TODO: Confirm the in-person service area and any public customer-facing address and coordinates before adding LocalBusiness markup.
export const socialProfiles = {
  LinkedIn: "https://www.linkedin.com/company/adwice-technologies/",
  Instagram: "https://www.instagram.com/ad__wice/",
  Facebook: "https://www.facebook.com/profile.php?id=61567329575393",
};
export const socialImage = {
  url: `${origin}/brand/adwice-social.webp`,
  width: 1200,
  height: 630,
  alt: "Adwice logo on a light background",
};

export const pages = {
  "/": { name: "Home", title: "Digital Marketing Platform for Small Businesses", description: summary },
  "/platform": { name: "Platform", title: "Google Ads and Meta Ads Platform", description: "See how Adwice helps small businesses plan, launch, and track Google Ads and Meta Ads campaigns from one platform." },
  "/website-analyzer": { name: "Website Analyzer", title: "Free Website Analyzer", description: "Check your website for search visibility, mobile usability, ad readiness, and missed opportunities to turn visitors into leads." },
  "/privacy-policy": { name: "Privacy Policy", title: "Privacy Policy", description: "Read the Adwice privacy policy to see how we collect, use, and protect your information." },
  "/terms-of-service": { name: "Terms of Service", title: "Terms of Service", description: "Read the Adwice terms of service for website access, accounts, payments, and use of the platform." },
  "/cancellation-policy": { name: "Cancellation and Refund Policy", title: "Cancellation and Refund Policy", description: "Read the Adwice cancellation and refund policy to learn how to cancel services and when a refund may apply." },
  "/shipping-and-delivery": { name: "Shipping and Delivery Policy", title: "Shipping and Delivery Policy", description: "Adwice is delivered online. Get access to the platform immediately after payment." },
  "/help": { name: "Help", title: "Small Business Advertising Guides", description: "Get answers about advertising costs, choosing a channel, launch timing, what Adwice includes, and where it serves businesses." },
} as const;

export function pageMetadata(path: string, page: { title: string; description: string }, article = false): Metadata {
  const title = `${page.title} | ${businessName}`;
  const url = origin + path;
  const { description } = page;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: businessName, type: article ? "article" : "website", images: [socialImage] },
    twitter: { card: "summary_large_image", title, description, images: [socialImage] },
  };
}

export const organizationId = `${origin}/#organization`;
export const siteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: businessName,
      url: origin + "/",
      logo: `${origin}/brand/adwice-mark.webp`,
      description: summary,
      email,
      telephone: phones,
      areaServed: "Worldwide",
      sameAs: Object.values(socialProfiles),
    },
    {
      "@type": "WebSite",
      "@id": `${origin}/#website`,
      name: businessName,
      url: origin + "/",
      inLanguage: "en",
      publisher: { "@id": organizationId },
    },
  ],
};

export function breadcrumbs(...paths: { path: string; name: string }[]) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ path: "/", name: "Home" }, ...paths].map(({ path, name }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: origin + path,
    })),
  };
}

export function faqSchema(faq: { question: string; answer: string }[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faq.map(({ question, answer }) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };
}

export function jsonLd(data: object) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}
