import { serverEnv } from "@/lib/env";
import {
  purgeSiteCache,
  purgeSiteCacheTags,
} from "@/lib/responseStoreDataCache";
import { siteRevalidateBody } from "@/lib/siteCacheTags";

const noindex = { "X-Robots-Tag": "noindex, nofollow" };

export async function POST(request: Request) {
  const token = serverEnv().REVALIDATE_TOKEN;
  if (
    !token ||
    !(await sameSecret(request.headers.get("authorization"), token))
  ) {
    return Response.json(
      { error: "Unauthorized" },
      { headers: noindex, status: 401 },
    );
  }
  const scope = await readScope(request);
  if (scope === "invalid") {
    return Response.json(
      { error: "Invalid cache tags" },
      { headers: noindex, status: 400 },
    );
  }
  const purge = scope ? purgeSiteCacheTags(scope) : purgeSiteCache();
  const purged = await purge.catch((error: unknown) => {
    console.error("Site cache purge failed", error);
    return false;
  });
  if (!purged) {
    return Response.json(
      { error: "The site cache could not be purged" },
      { headers: noindex, status: 503 },
    );
  }
  return Response.json(
    { revalidated: true, ...(scope ? { tags: scope } : {}) },
    { headers: noindex },
  );
}

async function readScope(
  request: Request,
): Promise<"invalid" | null | string[]> {
  const text = await request.text();
  if (!text) return null;
  try {
    const parsed = siteRevalidateBody.safeParse(JSON.parse(text));
    return parsed.success ? parsed.data.tags : "invalid";
  } catch {
    return "invalid";
  }
}

async function sameSecret(header: null | string, token: string) {
  const encoder = new TextEncoder();
  const [left, right] = await Promise.all(
    [header ?? "", `Bearer ${token}`].map((value) =>
      crypto.subtle.digest("SHA-256", encoder.encode(value)),
    ),
  );
  const a = new Uint8Array(left!);
  const b = new Uint8Array(right!);
  return a.every((byte, index) => byte === b[index]);
}
