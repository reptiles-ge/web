import { describe, expect, it } from "vitest";

import { getSpeciesAtlasMeta } from "@/data/speciesAtlasMetaTable";
import {
  buildLlmsFullText,
  buildLlmsIndexText,
  createLlmsSpecies,
} from "@/lib/llmsFiles";
import { llmsLinkHeader } from "@/lib/llmsPaths";
import { AI_CITATION_USER_AGENTS, buildRobotsTxt } from "@/lib/robotsTxt";

import { getGuideArticles } from "../../tests/fixtures/guideArticles";
import { getPublishedNewsArticles } from "../../tests/fixtures/newsSeed";
import {
  catalogSpeciesFixture,
  speciesCatalogFixture,
  speciesFixture,
} from "../../tests/fixtures/speciesCatalog";
import { defined } from "../../tests/support/defined";

const LLMS = createLlmsSpecies(
  {
    en: speciesCatalogFixture("en"),
    ka: speciesCatalogFixture("ka"),
    ru: speciesCatalogFixture("ru"),
    tr: speciesCatalogFixture("tr"),
  },
  getPublishedNewsArticles(),
  getGuideArticles(),
  getGuideArticles(),
);

const PREFIXED_LOCALES = ["en", "ru", "tr"] as const;
const ALL_LOCALES = ["ka", ...PREFIXED_LOCALES] as const;

function withFishFixture(locale: (typeof ALL_LOCALES)[number]) {
  const catalog = speciesCatalogFixture(locale);
  const fish = catalog.find((item) => item.id === "pseudopus-apodus");
  if (!fish) throw new Error("pseudopus-apodus fixture is missing");
  return [...catalog, { ...fish, group: "fish" as const, id: "fish-fixture" }];
}

const LLMS_WITH_FISH = createLlmsSpecies(
  {
    en: withFishFixture("en"),
    ka: withFishFixture("ka"),
    ru: withFishFixture("ru"),
    tr: withFishFixture("tr"),
  },
  getPublishedNewsArticles(),
  getGuideArticles(),
  getGuideArticles(),
);
const DEEP_GROUPS = new Set([
  "amphibian",
  "insect",
  "lizard",
  "scorpion",
  "snake",
  "spider",
  "turtle",
]);
const GEORGIAN_SCRIPT = /[\u10A0-\u10FF\u1C90-\u1CBF\u2D00-\u2D2F]/;

function markdownLinks(body: string) {
  return [...body.matchAll(/\]\(([^)]*)\)/g)].map((match) => match[1]);
}

function speciesCards(body: string) {
  const cards = new Map<string, string>();
  for (const card of body.split("\n### ").slice(1)) {
    const id = card.match(/^- Catalog id: (.+)$/m)?.[1];
    if (id) cards.set(id, card);
  }
  return cards;
}

function translatedBlocks(card: string) {
  const start = card.indexOf("\nFacts:");
  const end = card.indexOf("\nSources:");
  return start === -1 ? "" : card.slice(start, end === -1 ? undefined : end);
}

describe("buildRobotsTxt", () => {
  it("allows core crawling and names AI citation bots", () => {
    const body = buildRobotsTxt();

    expect(body).toContain(
      "User-agent: *\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\n",
    );
    expect(body).toContain("Disallow: /api/");
    expect(body).toContain("Sitemap: https://reptiles.ge/sitemap.xml");
    expect(body).toContain("llms.txt");
    expect(body).toContain("llms-full.txt");
    for (const locale of PREFIXED_LOCALES) {
      expect(body).toContain(`https://reptiles.ge/${locale}/llms.txt`);
      expect(body).toContain(`https://reptiles.ge/${locale}/llms-full.txt`);
    }

    for (const agent of AI_CITATION_USER_AGENTS) {
      expect(body).toContain(
        `User-agent: ${agent}\nContent-Signal: search=yes, ai-input=yes, ai-train=yes\nAllow: /\nDisallow: /api/\nDisallow: /admin\nDisallow: /admin/\n`,
      );
    }
  });
});

describe("buildLlmsIndexText", () => {
  it("keeps the public llms index synced with current atlas data", () => {
    const body = buildLlmsIndexText(LLMS);

    expect(body.startsWith("# Reptiles.ge")).toBe(true);
    expect(body).toContain(
      `Catalog of published profiles (${catalogSpeciesFixture().length} live pages)`,
    );
    expect(body).toContain("## News");
    expect(body).toContain("caucasian-toad-bufo-verrucosissimus-taxonomy-2026");
    expect(body).toContain("georgian-snakes-area-of-occupancy-2026");
    expect(body).toContain(
      "leatherback-turtle-first-turkish-black-sea-records-2026",
    );
    expect(body).toContain("## Scorpions species");
    expect(body).toContain("/morieli/chreli-morieli");
    expect(body).toContain("## Insects species");
    expect(body).toContain("/mtserebi/aziuri-farosana");
  });

  it("lists the API reference, the OpenAPI spec and the MCP server", () => {
    for (const locale of ["ka", ...PREFIXED_LOCALES] as const) {
      const body = buildLlmsIndexText(LLMS, locale);
      expect(body, locale).toContain("(https://reptiles.ge/docs)");
      expect(body, locale).toContain(
        "(https://reptiles.ge/v1/docs/openapi.json)",
      );
      expect(body, locale).toContain(
        "https://reptiles.ge/.well-known/api-catalog",
      );
      expect(body, locale).toContain("(https://api.reptiles.ge/v1/mcp)");
    }
  });

  it("places Georgia in the South Caucasus and describes the About page in both files", () => {
    for (const locale of ["ka", ...PREFIXED_LOCALES] as const) {
      const index = buildLlmsIndexText(LLMS, locale);
      const full = buildLlmsFullText(LLMS, locale);
      const about =
        "What the atlas is, what it will not infer, how texts are written, reviewed and corrected";
      for (const body of [index, full]) {
        expect(body, locale).toContain(
          "> Digital atlas of animals of Georgia, the country in the South Caucasus",
        );
        expect(body, locale).toContain(about);
      }
    }
  });
});

describe("buildLlmsFullText", () => {
  it("cuts long passages at sentence ends, never mid-sentence or at an abbreviation", () => {
    const lines = (["ka", ...PREFIXED_LOCALES] as const).flatMap((locale) =>
      buildLlmsFullText(LLMS, locale).split("\n"),
    );

    expect(lines.filter((line) => line.trimEnd().endsWith("…"))).toEqual([]);
    expect(
      lines.filter((line) =>
        /(?:\s[A-Z]|\b(?:e\.g|i\.e|cf|ssp|spp))\.$/.test(line.trimEnd()),
      ),
    ).toEqual([]);
  });

  it("builds an extractable corpus for published atlas pages", () => {
    const body = buildLlmsFullText(LLMS);

    expect(body.startsWith("# Reptiles.ge — llms-full")).toBe(true);
    expect(body).toContain("call 112");
    expect(body).toContain("## Priority pages");
    expect(body).toContain("## Snakes");
    expect(body).toContain("Macrovipera lebetinus");
    expect(body).toContain("გიურზა");
    expect(body).toContain("/gvelebi/giurza");
    expect(body).toContain("/en/snakes/macrovipera-lebetina");
    expect(body).toContain("10.3897/caucasiana.5.e189214");
    expect(body).toContain(
      `Published species cards: ${catalogSpeciesFixture().length}`,
    );
    expect(body.length).toBeGreaterThan(50_000);
    expect(body.length).toBeLessThan(900_000);
    expect(body).toContain("fuller cards");
  });

  it("keeps bite pages educational and omits medical schema claims", () => {
    const body = buildLlmsFullText(LLMS, "en");

    expect(body).toContain(
      "Symptoms may be absent early; medical staff must assess the bite.",
    );
    expect(buildLlmsFullText(LLMS)).not.toContain("MedicalWebPage");
    expect(body).not.toContain("MedicalWebPage");
  });

  it("prints the practical guides in Georgian with an English title and summary", () => {
    const body = buildLlmsFullText(LLMS);
    const guides = body.slice(
      body.indexOf("## Practical guides"),
      body.indexOf("## News"),
    );

    for (const article of getGuideArticles()) {
      expect(guides, article.id).toContain(`### ${article.copy.ka.title}\n`);
      expect(guides, article.id).toContain(
        `- English title: ${article.copy.en.title}\n`,
      );
      expect(guides, article.id).toContain(
        `- Q: ${defined(article.copy.ka.faq[0]).question}`,
      );
      expect(guides, article.id).not.toContain(
        `- Q: ${defined(article.copy.en.faq[0]).question}`,
      );
    }
    for (const line of guides.split("\n")) {
      if (line.startsWith("- Q: ")) expect(line).toMatch(/[\u10D0-\u10FF]/);
    }
  });

  it("links only to absolute URLs", () => {
    const body = buildLlmsFullText(LLMS);

    expect(body).not.toMatch(/\]\(\//);
    expect(body).toContain(
      "[შხამიანი გველგესლაა](https://reptiles.ge/gvelebi/shxamiani-gvelebi)",
    );
    expect(body).toContain(
      "[venomous viper](https://reptiles.ge/en/venomous-snakes)",
    );
    for (const [, href] of body.matchAll(
      /\]\((https:\/\/reptiles\.ge[^)]*)\)/g,
    )) {
      expect(href, href).not.toMatch(
        /^https:\/\/reptiles\.ge\/(snakes|lizards|turtles|amphibians|birds|mammals|spiders|scorpions|insects|venomous-snakes)(\/|$)/,
      );
    }
  });

  it("gives every species card its English name and summary", () => {
    const body = buildLlmsFullText(LLMS);
    const cards = body.split("\n### ").slice(1);
    const macrovipera = cards.find((card) =>
      card.startsWith("Macrovipera lebetinus"),
    );

    expect(macrovipera).toContain("- English name: Levantine viper");
    expect(macrovipera).toMatch(
      /\nEnglish summary: The Levantine viper\b[^\n]*\(Macrovipera lebetinus\)/,
    );
    expect(body.match(/^English summary: /gm)?.length).toBe(
      catalogSpeciesFixture().length,
    );
    expect(body).toContain(
      "- English title: Georgia has 56 reptiles and 12 amphibians — the 2026 checklist",
    );
  });

  it("labels a lookalike comparison source instead of dropping it", () => {
    const card = speciesCards(buildLlmsFullText(LLMS)).get(
      "macrovipera-lebetina",
    );

    expect(card).toContain(
      "- Jablonski et al. 2019 — Original description of Elaphe urartica (lookalike source: Elaphe urartica): https://doi.org/10.7717/peerj.6944",
    );
    expect(card).toContain(
      "- Tarkhnishvili et al. 2026 — Annotated checklist of Georgia's amphibians and reptiles: https://doi.org/10.3897/caucasiana.5.e189214",
    );
  });
});

describe("per-locale llms files", () => {
  it("serves an index for each prefixed locale with locale URLs", () => {
    for (const locale of PREFIXED_LOCALES) {
      const body = buildLlmsIndexText(LLMS, locale);

      expect(body.startsWith("# Reptiles.ge (")).toBe(true);
      expect(body).toContain(
        `[llms-full.txt](https://reptiles.ge/${locale}/llms-full.txt)`,
      );
      expect(body).toContain(
        `(https://reptiles.ge/${locale}/snakes/macrovipera-lebetina)`,
      );
      expect(body).toContain(`(https://reptiles.ge/${locale}/venomous-snakes)`);
      expect(body).not.toContain("](https://reptiles.ge/gvelebi");
      expect(body).toContain("[llms.txt](https://reptiles.ge/llms.txt)");
    }
    expect(buildLlmsIndexText(LLMS, "en")).toContain(
      "(https://reptiles.ge/en/quiz/which-snake)",
    );
    expect(buildLlmsIndexText(LLMS)).toContain(
      "[llms.txt](https://reptiles.ge/en/llms.txt)",
    );
  });

  it("gives every species with an English translation English Facts, Identification and FAQ", () => {
    const cards = speciesCards(buildLlmsFullText(LLMS, "en"));
    const catalog = catalogSpeciesFixture();

    expect(cards.size).toBe(catalog.length);
    for (const item of catalog) {
      const card = cards.get(item.id) ?? "";
      const english = speciesFixture(item.id, "en");
      expect(card, item.id).toMatch(/^- URL: https:\/\/reptiles\.ge\/en\//m);
      if (!english || !DEEP_GROUPS.has(getSpeciesAtlasMeta(item.id).group)) {
        continue;
      }
      expect(
        card.startsWith(`${item.scientificName} — ${english.commonName}`),
      ).toBe(true);
      if (english.stats.length > 0)
        expect(card, item.id).toContain("\nFacts:\n");
      if (english.identification?.summary) {
        expect(card, item.id).toContain("\nIdentification: ");
      }
      if ((english.faq ?? []).length > 0) {
        expect(card, item.id).toContain("\nFAQ:\n");
      }
    }
  });

  it("keeps Georgian script out of translated Facts, Identification and FAQ blocks", () => {
    for (const locale of PREFIXED_LOCALES) {
      for (const [id, card] of speciesCards(buildLlmsFullText(LLMS, locale))) {
        const blocks = translatedBlocks(card);
        expect(blocks, `${locale} ${id}`).not.toMatch(GEORGIAN_SCRIPT);
        expect(card.split("\n")[0], `${locale} ${id}`).not.toMatch(
          GEORGIAN_SCRIPT,
        );
      }
    }
  });

  it("links every locale file only to absolute URLs", () => {
    for (const locale of ["ka", ...PREFIXED_LOCALES] as const) {
      for (const body of [
        buildLlmsFullText(LLMS, locale),
        buildLlmsIndexText(LLMS, locale),
      ]) {
        for (const href of markdownLinks(body)) {
          expect(href, `${locale} ${href}`).toMatch(/^https:\/\//);
        }
      }
    }
  });

  it("never prints undefined in any locale file", () => {
    for (const locale of ALL_LOCALES) {
      for (const body of [
        buildLlmsFullText(LLMS_WITH_FISH, locale),
        buildLlmsIndexText(LLMS_WITH_FISH, locale),
      ]) {
        const lines = body.split("\n").filter((line) => /undefined/.test(line));
        expect(lines, locale).toEqual([]);
      }
    }
  });

  it("describes every group hub, fish included", () => {
    for (const locale of ALL_LOCALES) {
      const body = buildLlmsIndexText(LLMS_WITH_FISH, locale);
      expect(body, locale).toMatch(
        /^- \[Fish\]\(https:\/\/reptiles\.ge\/.+\): Fish hub \(\d+ published profiles?; published atlas profiles only, not a national fish list\)\.$/m,
      );
    }
  });

  it("keeps each full file well below the Georgian corpus size", () => {
    const ka = buildLlmsFullText(LLMS).length;
    for (const locale of PREFIXED_LOCALES) {
      const body = buildLlmsFullText(LLMS, locale);
      expect(body.startsWith("# Reptiles.ge — llms-full (")).toBe(true);
      expect(body).toContain(`Index: https://reptiles.ge/${locale}/llms.txt`);
      expect(body.length).toBeLessThan(ka);
      expect(body.length).toBeGreaterThan(50_000);
    }
  });

  it("points the Link header at the locale files", () => {
    expect(llmsLinkHeader("ka")).toContain("</llms.txt>");
    expect(llmsLinkHeader("ka")).toContain("</llms-full.txt>");
    expect(llmsLinkHeader("en")).toContain("</en/llms.txt>");
    expect(llmsLinkHeader("en")).toContain("</en/llms-full.txt>");
  });

  it("keeps hreflang out of the Link header", () => {
    for (const locale of ["ka", ...PREFIXED_LOCALES] as const) {
      expect(llmsLinkHeader(locale)).not.toContain("hreflang");
    }
  });
});
