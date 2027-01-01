import { sitemapRoute } from "@/lib/sitemapXml";

export const dynamic = "force-static";
export const revalidate = 3600;

export const GET = sitemapRoute("amphibians");
