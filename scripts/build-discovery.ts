import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, statSync, writeFileSync } from "node:fs";
import { guides } from "../app/help/guides";
import { businessName, origin, pages, summary } from "../app/seo";

const pageSources: Record<keyof typeof pages, string[]> = {
  "/": ["app/page.tsx", "app/home.tsx", "app/home-faq.ts", "config/adwice-plans.ts"],
  "/platform": ["app/platform/page.tsx"],
  "/website-analyzer": ["app/website-analyzer/page.tsx", "app/website-analyzer/ui.tsx"],
  "/privacy-policy": ["app/[legal]/page.tsx"],
  "/terms-of-service": ["app/[legal]/page.tsx"],
  "/cancellation-policy": ["app/[legal]/page.tsx"],
  "/shipping-and-delivery": ["app/[legal]/page.tsx"],
  "/help": ["app/help/layout.tsx", "app/help/page.tsx", "app/help/guides.ts"],
};

const common = ["app/seo.ts", "app/layout.tsx", "app/components/site-footer.tsx", "public/brand/adwice-social.webp", "public/brand/adwice-mark.webp", "public/brand/adwice-wordmark.webp"];
const guideSources = ["app/help/layout.tsx", "app/help/[slug]/page.tsx", "app/help/guides.ts"];
const routes = [
  ...Object.entries(pages).map(([path, page]) => ({ path, ...page, files: pageSources[path as keyof typeof pages] })),
  ...guides.map(({ slug, question, description }) => ({
    path: `/help/${slug}`, name: question, description,
    files: slug === "online-advertising-cost" ? [...guideSources, "config/adwice-plans.ts"] : guideSources,
  })),
];

function git(...args: string[]) {
  return execFileSync("git", args, { encoding: "utf8", env: { ...process.env, GIT_LITERAL_PATHSPECS: "1" } }).trim();
}

const sources = new Map([...new Set(routes.flatMap(({ files }) => [...files, ...common]))].map((file) => {
  const commitDate = git("log", "-1", "--format=%cI", "--", file);
  const dirty = git("status", "--porcelain", "--untracked-files=all", "--", file);
  const date = dirty || !commitDate ? statSync(file).mtime.toISOString().slice(0, 10) : commitDate.slice(0, 10);
  return [file, { date, content: readFileSync(file) }] as const;
}));

const entries = routes.map(({ path, files }) => {
  const hash = createHash("sha256");
  const dates = [...files, ...common].map((file) => {
    const source = sources.get(file)!;
    hash.update(file).update("\0").update(source.content).update("\0");
    return source.date;
  });
  return { url: origin + path, lastmod: dates.sort().at(-1), fingerprint: hash.digest("hex") };
});

writeFileSync("public/sitemap.xml", [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...entries.map(({ url, lastmod }) => `  <url><loc>${url}</loc><lastmod>${lastmod}</lastmod></url>`),
  "</urlset>",
  "",
].join("\n"));

writeFileSync("public/llms.txt", [
  `# ${businessName}`,
  "",
  `> ${summary}`,
  "",
  "## Key pages",
  "",
  ...routes.filter(({ path }) => !path.startsWith("/help/")).map(({ path, name, description }) => `- [${name}](${origin}${path}): ${description}`),
  "",
  "## Advertising guides",
  "",
  ...routes.filter(({ path }) => path.startsWith("/help/")).map(({ path, name, description }) => `- [${name}](${origin}${path}): ${description}`),
  "",
].join("\n"));

writeFileSync(".indexnow-build.json", JSON.stringify(Object.fromEntries(entries.map(({ url, fingerprint }) => [url, fingerprint])), null, 2) + "\n");
