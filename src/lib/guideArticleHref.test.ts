import { expect, it } from "vitest";

import { guideArticleHref, managedGuideId } from "@/lib/guideArticleHref";

it.each([
  ["datvi-shekhvedra", "datvtan-shekhvedra"],
  ["nagazi-bilikze", "nagazi-bilikze"],
])("resolves the public slug back to the same guide %s", (id, slug) => {
  expect(guideArticleHref({ id, pathname: `/guides/${id}` })).toEqual({
    pathname: "/guides/[slug]",
    params: { slug },
  });
  expect(managedGuideId(slug)).toBe(id);
});
