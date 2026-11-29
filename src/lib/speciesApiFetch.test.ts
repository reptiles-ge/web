import { describe, expect, it } from "vitest";

import { runWithCacheScope } from "./siteCacheScope";
import { CACHE_SCOPE_HEADER, speciesFetchOptions } from "./speciesApiFetch";

describe("speciesFetchOptions", () => {
  it("caches with the given tags until a clear, outside a species page", () => {
    expect(speciesFetchOptions(["species", "species:bubo-bubo"])).toEqual({
      init: {
        next: { revalidate: false, tags: ["species", "species:bubo-bubo"] },
      },
    });
  });

  it("keeps a species page's fetches apart under that species' tag only", () => {
    const options = runWithCacheScope(
      new Request("https://reptiles.ge/prinvelebi/zarnasho"),
      () => speciesFetchOptions(["species", "news"]),
    );
    expect(options).toEqual({
      headers: { [CACHE_SCOPE_HEADER]: "species:bubo-bubo" },
      init: { next: { revalidate: false, tags: ["species:bubo-bubo"] } },
    });
  });
});
