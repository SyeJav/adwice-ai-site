import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "../components/site-footer";
import { MobileMenu } from "../components/mobile-menu";
import { WhatsAppLink } from "../components/whatsapp-link";

import { PageSchema } from "../components/page-schema";
import { breadcrumbs, jsonLd, pageMetadata, pages } from "../seo";

const legalPaths = ["/privacy-policy", "/terms-of-service", "/cancellation-policy", "/shipping-and-delivery"] as const;

type LegalSection = {
  title: string;
  paragraphs?: string[];
  items?: string[];
};

const legalPages: Record<
  string,
  { title: string; sections: LegalSection[] }
> = {
  "privacy-policy": {
    title: "Privacy Policy",
    sections: [
      {
        title: "Introduction",
        paragraphs: [
          "Adwice Technologies Private Limited is committed to protecting your privacy. This Privacy Policy outlines how we collect, use, and safeguard your personal information.",
        ],
      },
      {
        title: "Information We Collect",
        items: [
          "Personal Information: Name, email, contact details, etc.",
          "Non-Personal Information: Browser type, IP address, and usage data collected via cookies.",
        ],
      },
      {
        title: "How We Use Your Information",
        items: [
          "To provide and improve our services.",
          "To communicate updates, offers, or promotions (with your consent).",
          "For compliance with legal and regulatory obligations.",
        ],
      },
      {
        title: "Sharing Your Information",
        paragraphs: [
          "We do not sell or share your personal information with third parties, except for:",
        ],
        items: [
          "Service providers assisting in delivering our services.",
          "Legal or regulatory authorities, if required by law.",
        ],
      },
      {
        title: "Your Rights",
        paragraphs: [
          "You have the right to access, modify, or delete your personal data. To exercise these rights, contact us at care@myadwice.com.",
        ],
      },
      {
        title: "Security",
        paragraphs: [
          "We implement robust security measures to protect your data. However, no method of transmission over the internet is 100% secure.",
        ],
      },
      {
        title: "Updates to Policy",
        paragraphs: [
          "This policy may be updated periodically. Continued use of our services indicates your acceptance of these changes.",
        ],
      },
    ],
  },
  "terms-of-service": {
    title: "Terms of Service",
    sections: [
      {
        title: "Introduction",
        paragraphs: [
          "Welcome to Adwice Technologies Private Limited. By accessing or using our website, services, or products, you agree to be bound by these terms and conditions. Please read them carefully. If you disagree with any part, you must refrain from using our platform.",
        ],
      },
      {
        title: "Services",
        paragraphs: [
          "Adwice Technologies Private Limited features Adwice, an AI-driven platform that helps advertising agencies automate and optimize their digital marketing campaigns on Google Ads and Meta Ads. The tool simplifies the ad creation process, provides AI-powered keyword suggestions, and continuously optimizes campaigns for better performance. All services are subject to availability and confirmation.",
        ],
      },
      {
        title: "User Responsibilities",
        items: [
          "You agree to provide accurate and complete information during registration or transactions.",
          "You shall not misuse our platform or engage in unlawful activities while using our services.",
        ],
      },
      {
        title: "Intellectual Property",
        paragraphs: [
          "All content, trademarks, and intellectual property on our website are owned by or licensed to Adwice Technologies Private Limited. Unauthorized use, reproduction, or distribution is prohibited.",
        ],
      },
      {
        title: "Limitation of Liability",
        paragraphs: [
          "Adwice Technologies Private Limited shall not be held liable for any indirect, incidental, or consequential damages arising from the use of our services.",
        ],
      },
      {
        title: "Changes to Terms",
        paragraphs: [
          "We reserve the right to modify these terms at any time. Users will be notified of significant changes. Continued use constitutes acceptance of updated terms.",
        ],
      },
    ],
  },
  "cancellation-policy": {
    title: "Cancellation and Refund Policy",
    sections: [
      {
        title: "Cancellation Policy",
        items: [
          "Cancellations must be made in writing via email to care@myadwice.com.",
          "For service-based contracts, cancellations made within same day of agreement may incur a cancellation fee of 0%.",
        ],
      },
      {
        title: "Refund Policy",
        items: [
          "Refunds are processed within 7 days after approval.",
          "No refunds will be provided for completed services or software licenses already delivered/activated.",
          "For unused services, partial refunds may apply at our discretion.",
        ],
      },
      {
        title: "Non-Refundable Items",
        paragraphs: [
          "Certain products or services, such as custom software solutions or consulting fees, may be non-refundable.",
        ],
      },
    ],
  },
  "shipping-and-delivery": {
    title: "Shipping and Delivery Policy",
    sections: [
      {
        title: "Online delivery and access",
        paragraphs: [
          "Adwice is a digital service delivered entirely online. Your platform access is available immediately after payment.",
          "If you need help accessing Adwice after payment, contact care@myadwice.com.",
        ],
      },
    ],
  },
};

export function generateStaticParams() {
  return Object.keys(legalPages).map((legal) => ({ legal }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ legal: string }>;
}): Promise<Metadata> {
  const { legal } = await params;
  const path = legalPaths.find((candidate) => candidate === `/${legal}`);
  if (!path) notFound();
  return pageMetadata(path, pages[path]);
}

export default async function LegalPage({
  params,
}: {
  params: Promise<{ legal: string }>;
}) {
  const { legal } = await params;
  const path = legalPaths.find((candidate) => candidate === `/${legal}`);
  if (!path) notFound();
  const page = legalPages[legal];
  const schema = jsonLd({ "@context": "https://schema.org", ...breadcrumbs({ path, name: page.title }) });

  return (
    <>
      <PageSchema json={schema} />
      <header className="nav shell">
        <Link className="brand" href="/">
          <Image
            src="/brand/adwice-wordmark.webp"
            alt="Adwice"
            width={247}
            height={86}
          />
        </Link>
        <nav>
          <Link href="/#how">How it works</Link>
          <Link href="/#benefits">Why Adwice</Link>
          <Link href="/#contact">Contact</Link>
        </nav>
        <div className="navActions">
          <WhatsAppLink />
          <Link className="navCta" href="/#contact">
            Get started
          </Link>
          <MobileMenu
            links={[
              { label: "How it works", href: "/#how" },
              { label: "Why Adwice", href: "/#benefits" },
              { label: "Contact", href: "/#contact" },
            ]}
            action={{ label: "Get started", href: "/#contact" }}
          />
        </div>
      </header>
      <main className="legalPage">
        <section className="legalHero">
          <div className="shell">
            <p className="sectionTag">Legal</p>
            <h1>{page.title}</h1>
            <p>{pages[path].description}</p>
          </div>
        </section>
        <article className="legalContent shell">
          {page.sections.map((section) => (
            <section key={section.title}>
              <h2>{section.title}</h2>
              {section.paragraphs?.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
              {section.items && (
                <ul>
                  {section.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </article>
      </main>
      <SiteFooter />
    </>
  );
}
