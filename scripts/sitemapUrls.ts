import { mapPool } from "./scriptUtils";

async function readXml(url: string) {
  const response = await fetch(url);
  if (!response.ok) throw new Error(`${url} returned ${response.status}`);
  return response.text();
}

function locations(xml: string) {
  return Array.from(xml.matchAll(/<loc>([^<]+)<\/loc>/g), ([, loc]) =>
    loc!.trim().replaceAll("&amp;", "&"),
  );
}

export async function sitemapPageUrls(root: string) {
  const xml = await readXml(root);
  if (!xml.includes("<sitemapindex")) return locations(xml);
  const groups = await mapPool(locations(xml), 3, async (url) => {
    const child = new URL(root);
    child.pathname = new URL(url).pathname;
    return locations(await readXml(child.href));
  });
  return groups.flat();
}
