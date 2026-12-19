import { PageSchema } from "./components/page-schema";
import { homeFaq } from "./home-faq";
import Home from "./home";
import { faqSchema, jsonLd, pageMetadata, pages } from "./seo";

export const metadata = pageMetadata("/", pages["/"]);

export default function HomePage() {
  return (
    <>
      <PageSchema json={jsonLd({ "@context": "https://schema.org", ...faqSchema(homeFaq) })} />
      <Home />
    </>
  );
}
