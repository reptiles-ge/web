import { GROUP_HUB_LIST } from "@/lib/groupHubs";
import { escapeXml } from "@/lib/newsFeed";
import { SITEMAP_CACHE_CONTROL } from "@/lib/responseCacheControl";
import { absoluteUrl } from "@/lib/site";
import sitemap, {
  otherSections,
  type SitemapSection,
  speciesSections,
} from "@/lib/sitemapEntries";
import { getSpeciesCatalogCounts } from "@/lib/speciesCatalogApi";

const namespace = "http://www.sitemaps.org/schemas/sitemap/0.9";

export async function sitemapIndex() {
  const { groups } = await getSpeciesCatalogCounts("ka");
  const sections = new Set<SitemapSection>(otherSections);
  for (const { group } of GROUP_HUB_LIST)
    if (groups[group] > 0) sections.add(speciesSections[group]);
  const links = [...sections].map(
    (section) =>
      `<sitemap><loc>${escapeXml(absoluteUrl(`/sitemap-${section}.xml`))}</loc></sitemap>`,
  );
  return xml(
    `<sitemapindex xmlns="${namespace}">\n${links.join("\n")}\n</sitemapindex>`,
  );
}

export function sitemapRoute(section: SitemapSection) {
  return async function GET() {
    const entries = await sitemap(section);
    if (!entries.length) return new Response(null, { status: 404 });
    const lines = [
      `<urlset xmlns="${namespace}" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1" xmlns:xhtml="http://www.w3.org/1999/xhtml">`,
    ];
    for (const { alternates, images, lastModified, url } of entries) {
      lines.push("<url>", `<loc>${escapeXml(url)}</loc>`);
      for (const [lang, href] of Object.entries(alternates?.languages ?? {})) {
        lines.push(
          `<xhtml:link rel="alternate" hreflang="${escapeXml(lang)}" href="${escapeXml(String(href))}" />`,
        );
      }
      for (const image of images ?? [])
        lines.push(
          `<image:image><image:loc>${escapeXml(image)}</image:loc></image:image>`,
        );
      if (lastModified)
        lines.push(
          `<lastmod>${escapeXml(typeof lastModified === "string" ? lastModified : lastModified.toISOString())}</lastmod>`,
        );
      lines.push("</url>");
    }
    lines.push("</urlset>");
    return xml(lines.join("\n"));
  };
}

function xml(body: string) {
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?>\n' + body + "\n",
    {
      headers: {
        "Cache-Control": SITEMAP_CACHE_CONTROL,
        "Content-Type": "application/xml; charset=utf-8",
      },
    },
  );
}
