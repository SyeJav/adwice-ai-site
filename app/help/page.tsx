import Link from "next/link";
import { PageSchema } from "../components/page-schema";
import { breadcrumbs, jsonLd, pageMetadata, pages } from "../seo";
import { guides } from "./guides";

const path = "/help";
export const metadata = pageMetadata(path, pages[path]);
const schema = jsonLd({ "@context": "https://schema.org", ...breadcrumbs({ path, name: pages[path].name }) });

export default function HelpPage() {
  return (
    <main className="legalPage">
      <PageSchema json={schema} />
      <section className="legalHero">
        <div className="shell">
          <h1>Small business advertising guides</h1>
          <p>Use these small business advertising guides to plan your budget, compare Google Ads and Meta Ads, and see how Adwice fits your next campaign.</p>
        </div>
      </section>
      <div className="legalContent shell">
        <h2>Advertising guides for your first campaign</h2>
        {guides.map((guide) => (
          <section key={guide.slug}>
            <h3><Link href={`/help/${guide.slug}`}>{guide.question}</Link></h3>
            <p>{guide.description}</p>
          </section>
        ))}
      </div>
    </main>
  );
}
