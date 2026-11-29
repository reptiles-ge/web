import { describe, expect, it } from "vitest";

import {
  currentCacheScope,
  runWithCacheScope,
  speciesPageCacheScope,
} from "./siteCacheScope";

function page(path: string) {
  return new Request(`https://reptiles.ge${path}`);
}

describe("speciesPageCacheScope", () => {
  it("names the species of a profile page in every locale", () => {
    expect(speciesPageCacheScope("/gvelebi/giurza")).toBe(
      "species:macrovipera-lebetina",
    );
    for (const locale of ["en", "ru", "tr"]) {
      expect(
        speciesPageCacheScope(`/${locale}/snakes/macrovipera-lebetina`),
      ).toBe("species:macrovipera-lebetina");
    }
    expect(speciesPageCacheScope("/prinvelebi/zarnasho")).toBe(
      "species:bubo-bubo",
    );
    expect(speciesPageCacheScope("/en/birds/bubo-bubo/")).toBe(
      "species:bubo-bubo",
    );
  });

  it("gives a former slug the scope of its species", () => {
    expect(speciesPageCacheScope("/gvelebi/tsqlis-ankara")).toBe(
      "species:natrix-tessellata",
    );
  });

  it("leaves every other page in the shared scope", () => {
    for (const path of [
      "/",
      "/en",
      "/gvelebi",
      "/en/snakes",
      "/gvelebi/shxamiani-gvelebi",
      "/en/snakes/bite",
      "/xvlikebi/saxeoebebi",
      "/amfibiebi/bayayi/saxeoebebi",
      "/gvelebi/giurza/extra",
      "/en/birds/macrovipera-lebetina",
      "/prinvelebi/giurza",
      "/gvelebi/a-species-published-after-the-deploy",
      "/gvelebi/dolichophis-caspius",
      "/ka/gvelebi/giurza",
      "/news/giurza",
      "/gvelebi/%E0%A4%A",
    ]) {
      expect(speciesPageCacheScope(path), path).toBeUndefined();
    }
  });
});

describe("runWithCacheScope", () => {
  it("keeps the scope of the request for everything the render awaits", async () => {
    const seen = await runWithCacheScope(page("/gvelebi/giurza"), async () => {
      await new Promise((resolve) => setTimeout(resolve, 1));
      const nested = await Promise.all([
        Promise.resolve().then(currentCacheScope),
        new Promise<string | undefined>((resolve) =>
          queueMicrotask(() => resolve(currentCacheScope())),
        ),
      ]);
      return [currentCacheScope(), ...nested];
    });
    expect(seen).toEqual([
      "species:macrovipera-lebetina",
      "species:macrovipera-lebetina",
      "species:macrovipera-lebetina",
    ]);
  });

  it("keeps concurrent requests apart and leaves nothing behind", async () => {
    const [snake, hub] = await Promise.all([
      runWithCacheScope(
        page("/en/snakes/macrovipera-lebetina?_rsc=1"),
        () =>
          new Promise<string | undefined>((resolve) =>
            setTimeout(() => resolve(currentCacheScope()), 5),
          ),
      ),
      runWithCacheScope(
        page("/gvelebi"),
        () =>
          new Promise<string | undefined>((resolve) =>
            setTimeout(() => resolve(currentCacheScope()), 1),
          ),
      ),
    ]);
    expect(snake).toBe("species:macrovipera-lebetina");
    expect(hub).toBeUndefined();
    expect(currentCacheScope()).toBeUndefined();
  });
});
