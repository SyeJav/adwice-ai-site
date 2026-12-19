import { readFile, rename, writeFile } from "node:fs/promises";

const host = "myadwice.com";
// IndexNow requires this verification key to be publicly downloadable.
const key = "fbc158727c0541868fa72d56c203b868";
const keyLocation = `https://${host}/${key}.txt`;
const statePath = process.env.INDEXNOW_STATE_FILE || ".indexnow-submitted.json";

const current = JSON.parse(await readFile(".indexnow-build.json", "utf8"));
const previous = await readFile(statePath, "utf8").then(JSON.parse, (error) => {
  if (error.code === "ENOENT") return {};
  throw error;
});
const urlList = [...new Set([...Object.keys(current), ...Object.keys(previous)])]
  .filter((url) => current[url] !== previous[url]);

if (urlList.length === 0) {
  console.log("IndexNow: no changed URLs.");
} else if (process.argv.includes("--dry-run")) {
  console.log(urlList.join("\n"));
} else {
  const expectedSitemap = await readFile("public/sitemap.xml", "utf8");
  const [publishedKey, publishedSitemap] = await Promise.all([keyLocation, `https://${host}/sitemap.xml`]
    .map((url) => fetch(url, { signal: AbortSignal.timeout(15000), cache: "no-store" }).then(async (response) => {
      if (!response.ok) throw new Error(`Cannot verify ${url}: HTTP ${response.status}`);
      return response.text();
    })));
  if (publishedKey.trim() !== key || publishedSitemap !== expectedSitemap) {
    throw new Error("The live verification key or sitemap does not match this build.");
  }

  const response = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation, urlList }),
    signal: AbortSignal.timeout(20000),
  });
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow HTTP ${response.status}. Submission state was kept for retry.`);
  }
  const pendingState = `${statePath}.${process.pid}.tmp`;
  await writeFile(pendingState, JSON.stringify(current, null, 2) + "\n");
  await rename(pendingState, statePath);
  console.log(`IndexNow accepted ${urlList.length} URL(s), HTTP ${response.status}.`);
}
