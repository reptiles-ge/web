import { sitemapIndex } from "@/lib/sitemapXml";

export const dynamic = "force-static";
export const revalidate = 3600;

export function GET() {
  return sitemapIndex();
}
