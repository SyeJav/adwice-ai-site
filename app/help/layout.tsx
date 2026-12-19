import Image from "next/image";
import Link from "next/link";
import { MobileMenu } from "../components/mobile-menu";
import { SiteFooter } from "../components/site-footer";

const links = [
  { href: "/platform", label: "Features" },
  { href: "/website-analyzer", label: "Free Website Analyzer" },
  { href: "/help", label: "Help" },
];

export default function HelpLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="nav shell">
        <Link className="brand" href="/" aria-label="Adwice home">
          <Image src="/brand/adwice-wordmark.webp" alt="Adwice" width={247} height={86} />
        </Link>
        <nav aria-label="Main navigation">
          {links.map(({ href, label }) => <Link key={href} href={href}>{label}</Link>)}
        </nav>
        <div className="navActions">
          <Link className="navCta" href="/#contact">Get started</Link>
          <MobileMenu links={links} action={{ href: "/#contact", label: "Get started" }} />
        </div>
      </header>
      {children}
      <SiteFooter />
    </>
  );
}
