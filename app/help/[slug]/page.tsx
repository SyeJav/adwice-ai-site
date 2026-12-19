import Link from "next/link";
import { notFound } from "next/navigation";
import { PageSchema } from "../../components/page-schema";
import { breadcrumbs, businessName, faqSchema, jsonLd, organizationId, origin, pageMetadata, socialImage } from "../../seo";
import { guides } from "../guides";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

async function getGuide(params: Props["params"]) {
  const { slug } = await params;
  const guide = guides.find((entry) => entry.slug === slug);
  if (!guide) notFound();
  return guide;
}

export async function generateMetadata({ params }: Props) {
  const guide = await getGuide(params);
  return pageMetadata(`/help/${guide.slug}`, guide, true);
}

export default async function GuidePage({ params }: Props) {
  const guide = await getGuide(params);
  const path = `/help/${guide.slug}`;
  const publisher = { "@type": "Organization", "@id": organizationId, name: businessName, url: origin + "/" };
  const schema = jsonLd({
    "@context": "https://schema.org",
    "@graph": [
      breadcrumbs({ path: "/help", name: "Help" }, { path, name: guide.title }),
      {
        "@type": "Article",
        mainEntityOfPage: origin + path,
        headline: guide.question,
        description: guide.description,
        image: socialImage.url,
        author: publisher,
        publisher,
        datePublished: guide.date,
        inLanguage: "en",
      },
      faqSchema(guide.faq),
    ],
  });
  const related = guides.filter(({ slug }) => slug !== guide.slug).slice(0, 2);

  return (
    <main className="legalPage">
      <PageSchema json={schema} />
      <article>
        <header className="legalHero">
          <div className="shell">
            <h1>{guide.question}</h1>
            <p>{guide.answer}</p>
            <time dateTime={guide.date}>{new Intl.DateTimeFormat("en", { dateStyle: "long", timeZone: "UTC" }).format(new Date(guide.date))}</time>
          </div>
        </header>
        <div className="legalContent shell">
          <section>
            <h2>{guide.heading}</h2>
            {guide.details.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            <Link href={guide.serviceLink}>{guide.serviceLabel}</Link>
          </section>
          <section>
            <h2>Frequently asked questions</h2>
            {guide.faq.map(({ question, answer }) => (
              <div key={question}>
                <h3>{question}</h3>
                <p>{answer}</p>
              </div>
            ))}
          </section>
          <section>
            <h2>Related guides</h2>
            {related.map(({ slug, title }) => <p key={slug}><Link href={`/help/${slug}`}>{title}</Link></p>)}
            <Link href="/help">Browse all advertising guides</Link>
          </section>
        </div>
      </article>
    </main>
  );
}
