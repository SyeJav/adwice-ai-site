import assert from "node:assert/strict";
import test from "node:test";
import { load } from "cheerio";
import { startServer } from "./next-server.mjs";

test("renders the homepage", async (t) => {
  const server = await startServer();
  t.after(server.close);
  const response = await fetch(server.baseUrl);
  assert.equal(response.status, 200);
  assert.match(load(await response.text())("h1").text(), /digital marketing platform for small businesses/i);
});

test("includes the Google Ads tag on every page", async (t) => {
  const server = await startServer();
  t.after(server.close);

  for (const path of ["/", "/platform", "/privacy-policy"]) {
    const response = await fetch(`${server.baseUrl}${path}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /googletagmanager\.com\/gtag\/js\?id=AW-18454790985/);
    assert.match(html, /AW-18454790985\/FTeFCO_n1_kcEMmG999E/);
    assert.match(html, /https:\/\/wa\.me\/917011410689/);
    assert.match(html, /\+46761889848/);
    assert.match(html, /\+917011410689/);
  }
});

test("includes the Meta Pixel on every page", async (t) => {
  const server = await startServer();
  t.after(server.close);

  for (const path of ["/", "/platform", "/privacy-policy"]) {
    const response = await fetch(`${server.baseUrl}${path}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /connect\.facebook\.net\/en_US\/fbevents\.js/);
    assert.match(html, /fbq\('init', '2015224922626516'\)/);
    assert.match(html, /adwice:consent/);
  }
});

test("includes LeadProof and click-to-call links on every page", async (t) => {
  const server = await startServer();
  t.after(server.close);

  for (const path of ["/", "/platform", "/privacy-policy"]) {
    const response = await fetch(`${server.baseUrl}${path}`);
    assert.equal(response.status, 200);
    const html = await response.text();
    assert.match(html, /(?:leadproof\.myadwice\.com|leads\.myadwice\.com|localhost:5173)\/(?:app\/)?tracker\.js/);
    assert.match(html, /lp_site_9eb6bbc90d33ee8e232c3488d267d61e/);
    assert.match(html, /tel:\+46761889848/);
    assert.match(html, /tel:\+917011410689/);
    assert.match(html, /Cookie settings/);
  }
});

test("serves sitemap pages and their SEO markup without JavaScript", async (t) => {
  const server = await startServer();
  t.after(server.close);

  const sitemapResponse = await fetch(`${server.baseUrl}/sitemap.xml`);
  assert.equal(sitemapResponse.status, 200);
  const sitemap = load(await sitemapResponse.text(), { xmlMode: true });
  const entries = sitemap("url").toArray();
  assert.equal(entries.length, 14);

  const titles = new Set();
  const descriptions = new Set();
  for (const entry of entries) {
    const url = new URL(sitemap(entry).find("loc").text());
    assert.equal(url.origin, "https://myadwice.com");
    assert.match(sitemap(entry).find("lastmod").text(), /^\d{4}-\d{2}-\d{2}$/);

    const response = await fetch(`${server.baseUrl}${url.pathname}`);
    assert.equal(response.status, 200, url.pathname);
    const $ = load(await response.text());
    assert.equal($("html").attr("lang"), "en");
    assert.equal($("main h1").length, 1, url.pathname);
    assert.equal(new URL($('head link[rel="canonical"]').attr("href")).href, url.href);
    assert.equal($("head title").length, 1);
    assert.equal($('head meta[name="description"]').length, 1);
    const title = $("head title").text();
    const description = $('head meta[name="description"]').attr("content");
    assert.ok(title.length > 0 && title.length <= 60);
    assert.ok(description.length > 0 && description.length <= 155);
    titles.add(title);
    descriptions.add(description);
    assert.equal($('meta[property="og:image:width"]').attr("content"), "1200");
    assert.equal($('meta[property="og:image:height"]').attr("content"), "630");
    assert.equal($('meta[name="twitter:card"]').attr("content"), "summary_large_image");

    for (const image of $("img").toArray()) {
      assert.notEqual($(image).attr("alt"), undefined);
      assert.ok(Number($(image).attr("width")) > 0 && Number($(image).attr("height")) > 0);
    }

    const types = $('head script[type="application/ld+json"]').toArray().flatMap((script) => {
      const schema = JSON.parse($(script).text());
      return (schema["@graph"] ?? [schema]).map((item) => item["@type"]);
    });
    assert.ok(types.includes("Organization") && types.includes("WebSite"));
    if (url.pathname !== "/") assert.ok(types.includes("BreadcrumbList"));
    if (url.pathname === "/platform") assert.ok(types.includes("Service"));
    if (url.pathname.startsWith("/help/")) {
      assert.ok(types.includes("Article") && types.includes("FAQPage"));
      const answer = $("article header p").first().text().trim().split(/\s+/);
      assert.ok(answer.length >= 40 && answer.length <= 60);
      assert.ok($("article time").attr("datetime"));
    }
  }

  assert.equal(titles.size, entries.length);
  assert.equal(descriptions.size, entries.length);
  const report = load(await (await fetch(`${server.baseUrl}/website-analyzer/report/seo-test`)).text());
  assert.match(report('meta[name="robots"]').attr("content"), /noindex/);
  assert.equal(report('link[rel="canonical"]').length, 0);
});
