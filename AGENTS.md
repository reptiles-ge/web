<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# reptiles.ge — agent map

Bilingual (KA canonical, EN secondary; RU/TR also live) atlas of animals of Georgia: [reptiles.ge](https://reptiles.ge). Herpetofauna is the deepest layer (Tarkhnishvili et al. 2026 checklist). Birds and mammals have hubs, species-index clusters, and profiles — indexes list published atlas pages, not a complete national fauna.

This file is the project map for agents. Humans: see `README.md`.

## Stack

| Piece        | Detail                                                                                                 |
| ------------ | ------------------------------------------------------------------------------------------------------ |
| App          | Next.js 16 App Router, React 19, TypeScript strict                                                     |
| i18n         | `next-intl` v4 — `src/i18n/`, `messages/ka.json`, `en.json`, `ru.json`, `tr.json`                      |
| Style        | Tailwind 4, no CSS-in-JS. Only exception: antd in the admin app (`src/admin/`)                         |
| Alias        | `@/*` → `src/*`                                                                                        |
| Request edge | `src/proxy.ts` (Next 16 proxy, **not** `middleware.ts`)                                                |
| Worker entry | `src/worker.ts` (vinext fetch handler; maintenance, API docs proxy, Markdown for agents, script nonce) |
| Images       | `https://cdn.reptiles.ge` (`images.unoptimized: true`)                                                 |
| Site         | `src/lib/site.ts` — `https://reptiles.ge`, default locale `ka`                                         |

Do not add code comments. Do not invent UI copy in one locale only.

## Read first

| Task                          | Start here                                                                                        |
| ----------------------------- | ------------------------------------------------------------------------------------------------- |
| Species content (D1)          | `.agents/skills/api/SKILL.md`, then `src/lib/speciesProfileApi.ts` / `speciesCatalogApi.ts`       |
| AI edits to a species page    | `.agents/skills/species-drafts/SKILL.md` — `pnpm species:draft` pull → edit → push as a draft     |
| Writing style (all prose)     | `src/prompts/writing-style.md` — binding house style; AI prompts load it                          |
| Group (snake/lizard/…)        | `src/data/speciesAtlas.ts`                                                                        |
| Public URL / slug             | `src/lib/speciesSlugRules.ts`, `src/lib/speciesSlugTable.ts`                                      |
| Localized pathnames           | `src/i18n/pathnames.ts`                                                                           |
| Group hubs                    | `src/lib/groupHubs.ts`, `src/lib/createGroupHubRoute.tsx`                                         |
| Cluster guides                | `src/lib/clusterGuides.ts`, `src/lib/createClusterGuideRoute.tsx`                                 |
| Guide articles (bat, wasp, …) | `.agents/skills/guide-article/SKILL.md` (playbook), `src/data/guideArticles.ts`                   |
| Species page factory          | `src/lib/createSpeciesRoute.tsx`                                                                  |
| Regions + map IDs             | `src/data/regions.ts` — **never infer** `speciesIds`                                              |
| Checklist status              | D1 `species.checklist_status_id`; source note in `src/data/herpetofauna-checklist.ts`             |
| Quiz registry                 | `src/lib/quizzes.ts`, `src/lib/snakeQuiz.ts`                                                      |
| Contributors                  | `src/lib/authorsApi.ts` (`/v1/contributors`, `/v1/authors`), `src/lib/creditAuthors.ts`           |
| News                          | `src/lib/newsApi.ts` (D1 through the API), `src/data/news.ts` (helpers), `scripts/news-import.ts` |
| 301 map                       | `src/proxy.ts` only (slug table: `speciesSlugTable.ts`)                                           |
| UI strings                    | `messages/ka.json` + `messages/en.json` (same keys)                                               |
| Maintenance mode              | `src/lib/maintenance.ts`, wired in `src/worker.ts`                                                |
| Releases, versions, tags      | `docs/RELEASING.md` (playbook), `.github/release.yml`                                             |
| Pinned / patched deps         | `docs/DEPENDENCIES.md` (vinext patch, img-compression SHA)                                        |
| API Worker (Hono, D1)         | `.agents/skills/api/SKILL.md` (binding rules), `src/api/`, `wrangler.api.jsonc`                   |
| Admin app (admin.reptiles.ge) | `src/admin/`, `vite.admin.config.ts`, `wrangler.admin.jsonc`                                      |

## Architecture

```text
src/app/[locale]/          routes (folder names = internal English pathnames)
src/components/            pages + UI
species content            D1 (reptiles-db) → reptiles-api (api.reptiles.ge) → server loaders in src/lib/
src/data/speciesSlugs.generated.ts gitignored (Edge slug table, from the API)
src/data/speciesAtlasMeta.generated.ts gitignored (group + habitats per species, from the API)
src/app/api/search/[locale] search index JSON, built from the API catalog (static per deploy)
news content             D1 (reptiles-db) → reptiles-api → src/lib/newsApi.ts; MDX is only the import format
long-form guide articles  D1 → reptiles-api → src/lib/guideArticlesApi.ts
src/data/news.ts           published news registry
src/lib/                   routing, SEO, quiz, clusters, news
src/i18n/                  next-intl routing + pathnames
messages/                  KA + EN copy
scripts/compile-*.ts       predev / prebuild
```

Route pages are thin factories:

- Hub: `createGroupHubRoute("snakes")` in `src/app/[locale]/snakes/page.tsx`
- Guide: `createClusterGuideRoute("snake-bite")` in `…/snakes/gvelis-nakbeni/page.tsx`
- Species: `createSpeciesHubRoute("snakes")` in `…/snakes/[slug]/page.tsx`
- Guide article: `createGuideArticleRoute("/mammals/ghamura-sakhlshi")` in `…/guides/ghamura-sakhlshi/page.tsx` (the D1 `pathname` stays the old key; `src/data/guideArticleRoutes.ts` maps it to the `/guides/…` route and the old URLs 301 there)

Internal hrefs use English pathnames (`/snakes`, `/snakes/[slug]`). Public KA URLs are Georgian (`/gvelebi`, `/gvelebi/giurza`). EN keeps English/scientific slugs (`/en/snakes/macrovipera-lebetina`). `Link` / `getPathname` from `@/i18n/navigation` — never hardcode locale prefixes.

Default locale has **no** `/ka` prefix (`localePrefix: as-needed`). `/ka` and `/ka/…` 301 via `src/proxy.ts`.

## Catalog

- **146** species in D1, **145** published. `dolichophis-caspius` is unpublished and 302s to the snake hub.
- Groups: 22 published snakes, 29 lizards, 4 turtles, 12 amphibians, 45 birds, 17 mammals, 8 spiders, 4 scorpions, 4 insects. The `fish` group (migration `0028`) has a hub (`/tevzebi`, `/en/fish`) and a species index (`/tevzebi/saxeoebebi`, `/en/fish/species`). A hub or species index with no published species renders, is `noindex, follow` and stays out of the sitemap until its first species is published.
- SSOT for live pages, quiz, atlas, search: the API, through `getSpeciesCatalog(locale, view)` and `getSpeciesProfile(id, locale)` — never a parallel species list.
- Atlas group + habitat tags come from D1 (`group`, `habitats` on the species record). `pnpm slugs:compile` writes them to the gitignored `src/data/speciesAtlasMeta.generated.ts`, and `getSpeciesAtlasMeta` (`src/data/speciesAtlasMetaTable.ts`) reads that file. There is no hand-written list; a new species gets its group on the next deploy after it is published.
- Nose-horned viper: the taxon is _Vipera ammodytes_, subspecies _transcaucasiana_ (Tarkhnishvili et al. 2026), and the species id is `vipera-transcaucasiana`. `vipera-ammodytes` URLs 301 to that single profile. Name it _Vipera transcaucasiana_ only as an older or alternative name (2009 IUCN account).
- `Macrovipera lebetinus` vs species id `macrovipera-lebetina`: explained on the გიურზა profile. Do not contradict it elsewhere.

## Species content (D1)

There is no species MDX. Species content lives in D1 and is served by `reptiles-api`; the site renders it on the server. Read `.agents/skills/api/SKILL.md` before changing anything about it.

1. AI changes to a species page go only through `pnpm species:draft` (`.agents/skills/species-drafts/SKILL.md`): pull the record, edit it locally, push it as a draft for the owner to merge. Edit through the local admin (`/admin` with `pnpm dev`). Text edits become drafts for approval, reviewed and merged on the **Drafts** page of `admin.reptiles.ge` (or the local admin); cover, crop, reorder, remove and coordinates write through the API. New gallery photos are added in the admin app (`admin.reptiles.ge`, **Add photos** on a species page; see "Admin app"). Field records and the interactive range map are part of the species record and change through drafts as well. There is no species creation in either admin: the local-admin form and `/api/admin/species-create` were removed in November 2026, and a new species is created in D1 by the owner.
2. The record rules are enforced by `src/api/schemas/speciesRecord.ts`: KA owns taxonomy, `danger`, images and `sources`; `en` / `ru` / `tr` translate the text and may re-credit KA photos by `src`; `faq`, `facts`, `stats` and `identification.traits` counts and `identification.colors` match KA.
3. Lookalikes live in D1 (`species_lookalikes`, part of the species record). Every catalog view returns them both ways (`lookalikes`), and the site reads them from there for the lookalike and related cards, the quiz and `llms`. So do the taxonomic order and class (`order`, `class`; migration `0021`), the checklist status (`checklistStatus`), the search feature flag (`featured`), publication (`status`) and the former slugs (`species_slugs`, served as `slugAliases` in the card view). There is no species list in code.
4. `pnpm slugs:compile` (part of `compile`) builds the gitignored slug table and the group/habitat table from the API card catalog, so a slug change or a new species reaches `src/proxy.ts`, links and grouping on the next deploy. Former slugs come from the catalog `slugAliases`. `src/proxy.ts` must import lookup from `speciesSlugTable.ts`, not `speciesRoutes.ts`.
5. Range map on a profile: only if the id is in some `regions[].speciesIds` or the species has field records in D1. Region membership is a data task in `regions.ts`. The interactive map's settings and texts (`rangeMap`: iNaturalist taxon id, `rangeSource`, `confirmedThreshold`, text overrides) live in D1 (`species_range_maps`, `species_range_map_texts`) and reach the site through `GET /v1/species/:slug/range-map` (`src/lib/speciesRangeMapApi.ts`). There are no per-species range map files in code; the shared default texts stay in `src/data/speciesRangeMaps/base.ts`. A region counts as part of the range only when the record table marks it confirmed (`confirmedThreshold` records, default 1: one record is enough).
6. Tests read species from `tests/fixtures/speciesSeed.sql`, a frozen snapshot taken when MDX was deleted, through the MSW API (`tests/msw/reptilesApi.ts`) and `tests/fixtures/speciesCatalog.ts`. They never read production data.

Empty/placeholder fields are hidden by `src/lib/speciesContent.ts`. Prefer a missing field over invented size, region, IUCN category, or Red List status.

Reference profiles: `macrovipera-lebetina`, `paralaudakia-caucasia`, `pseudopus-apodus`.

## Content integrity (non-negotiable)

This is a public scientific atlas, not a blog.

- **Do not invent.** No locality, region, measurement, IUCN/national status, venom effect, or endemic claim without a source already used on the site (see below).
- **Regions:** add a species id to `regions.ts` only when Tarkhnishvili et al. 2026 (DOI `10.3897/caucasiana.5.e189214`) — or a profile that already cites a locality — names that administrative unit. “Georgia”, “Caucasus”, “Colchis”, habitat type, IUCN global range, or a neighbouring region is **not** enough.
- **Candidate taxa:** keep the checklist note. Status lives in D1 (`checklistStatus` on the species record: `confirmed` \| `candidate` \| `introduced`) for amphibians and reptiles only; the API refuses it on any other group. The Tarkhnishvili 2026 source note stays in `src/data/herpetofauna-checklist.ts`. Do not “confirm” a species Tarkhnishvili marks as candidate. Birds, mammals, and spiders are out of scope for that map.
- **Darevskia:** 16 species; colour is not ID. Do not collapse them.
- **Medical:** bite / venom / yard pages are educational. Call **112**. Not first-aid protocol, not `MedicalWebPage` schema. `malpolon-insignitus` is Moderate / rear-fanged — not გიურზა.
- **No source names in profile prose:** every species text field, in all four locales, states the fact, not who reported it. No authors (`Gorgadze-ის კვლევაში`, `Kopaliani et al. 2014`), organisations or surveys named as a source, and no `X აღნიშნავს` / `X-ის მიხედვით` / `according to X` framing. Keep the year, place, kind of evidence (survey, report, estimate) and scope: `2006–2007 წლებში ალაზანზე…`. Sources belong only in `sources`. IUCN / Georgian Red List categories with their year, checklist status, and a taxonomic authority after a scientific name (`Ognev, 1931`) stay. This is an owner rule; do not reverse it for E-E-A-T or GEO.
- **Photos:** CDN URLs are often generic. Do not mark Georgia-field-verified without evidence. Keep credit; placeholder is OK.
- No `FAQPage` schema on guide pages (guide articles, cluster guides, `/snakes-in-the-yard`, `/venomous-snakes`). Google retired FAQ rich results on 2026-05-07. Keep the visible FAQ sections.

Sources we trust: Tarkhnishvili et al. 2026; Iankoshvili & Tarkhnishvili 2021 (when the checklist cites it); IUCN **species-specific** URL; Georgia Red List only when the profile already cites it.

## Public URL map

KA is canonical. EN uses the English pathname. Old `/species/{id}` 301s in `proxy.ts`. Folder under `src/app/[locale]/` matches the **internal** pathname.

| KA                                                     | EN                                                          | Kind                                                |
| ------------------------------------------------------ | ----------------------------------------------------------- | --------------------------------------------------- |
| `/`                                                    | `/en`                                                       | Home                                                |
| `/species`                                             | `/en/species`                                               | Atlas                                               |
| `/gvelebi`                                             | `/en/snakes`                                                | Hub                                                 |
| `/gvelebi/shxamiani-gvelebi`                           | `/en/venomous-snakes`                                       | Guide                                               |
| `/gvelebi/shxamiani-gvelis-amocnoba`                   | `/en/snakes/identify-venomous`                              | Guide                                               |
| `/gvelebi/gvelis-nakbeni`                              | `/en/snakes/bite`                                           | Guide (educational)                                 |
| `/gvelebi/gavrtseleba`                                 | `/en/snakes/range`                                          | Guide                                               |
| `/gvelebi/didi-gvelebi`                                | `/en/snakes/largest`                                        | Guide                                               |
| `/gvelebi/gveli-ezoshi`                                | `/en/snakes-in-the-yard`                                    | Guide                                               |
| `/gvelebi/giurza` (etc.)                               | `/en/snakes/macrovipera-lebetina`                           | Species                                             |
| `/xvlikebi` …                                          | `/en/lizards` …                                             | Hub + index + ID + Darevskia + glass-lizard compare |
| `/xvlikebi/darevskia`                                  | `/en/lizards/darevskia`                                     | Guide (colour is not ID)                            |
| `/kuebi` …                                             | `/en/turtles` …                                             | Hub + index + land + freshwater + ID                |
| `/amfibiebi` …                                         | `/en/amphibians` …                                          | Hub + index + frogs guide + frogs index + newts     |
| `/prinvelebi`, `/prinvelebi/saxeoebebi`                | `/en/birds`, `/en/birds/species`                            | Hub + published-profile index                       |
| `/dzuzumtsovrebi`, `/dzuzumtsovrebi/saxeoebebi`        | `/en/mammals`, `/en/mammals/species`                        | Hub + published-profile index                       |
| `/gidebi`, `/gidebi/molashqreebistvis` (etc.)          | `/en/guides`, `/en/guides/hikers`                           | Guides index + audience filters                     |
| `/gidebi/ghamura-sakhlshi`                             | `/en/guides/bat-in-the-house`                               | Guide article                                       |
| `/gidebi/krazanis-bude`                                | `/en/guides/wasp-nest`                                      | Guide article                                       |
| `/tevzebi`, `/tevzebi/saxeoebebi`                      | `/en/fish`, `/en/fish/species`                              | Hub + published-profile index                       |
| `/regions`, `/regions/{id}`                            | same                                                        | 12 regions                                          |
| `/quiz`, `/quiz/romeli-gvelia`, `/quiz/romeli-xvlikia` | `/en/quiz`, `/en/quiz/which-snake`, `/en/quiz/which-lizard` | Hub + two live quizzes                              |
| `/riskis-doneebi`                                      | `/en/risk-to-humans`                                        | Risk legend                                         |
| `/about`, `/contact`                                   | `/en/about`, `/en/contact`                                  | Site                                                |
| `/news`, `/news/{slug}`                                | `/en/news`, `/en/news/{slug}`                               | News                                                |
| `/kontributorebi`                                      | `/en/contributors`                                          | Contributor index                                   |
| `/kontributorebi/sandro-khakhva` (etc.)                | `/en/contributors/sandro-khakhva`                           | Contributor page                                    |
| `/docs`                                                | same (no locale)                                            | API reference (proxied from `api.reptiles.ge`)      |

There is **no** `/konservacia` cluster. Conservation copy lives on profiles, not standalone Red List guides.

`src/app/[locale]/[...rest]/page.tsx` is 404 `noindex`. Do not create thin duplicate URLs.

New cluster page checklist: `pathnames.ts` → `RESERVED_HUB_SLUGS` → `CLUSTER_GUIDES` + factory page → messages in KA/EN/RU/TR → 301s in `src/proxy.ts` for any old/cross-locale slug.

## Guide articles

Long-form, answer-first practical guides (bat in the house, wasp nest, …) use one shared builder. **Before adding or editing one, read `.agents/skills/guide-article/SKILL.md`.**

- Use the Guides page of the admin to manage long-form guide articles in D1. Each guide has four locales, images, sources and search metadata.
- Register it in `src/data/guideArticles.ts` and `src/data/guideArticlePaths.ts`. The route is a 3-line `createGuideArticleRoute(path)` page.
- Sitemap, site search, `llms.txt`, footer and home SEO links, navbar, and the KA↔Latin 301s (`src/proxy.ts`) derive from the registry. Do not hand-add them.
- `src/data/guideArticles.test.ts` fails on any missing wiring: pathnames, reserved slugs, dates, hub card, messages, images, and locale parity. Do not weaken it.
- The `summary` renders as an "In short" (მოკლედ) box after the last section. Never render it under the H1 (owner decision, enforced by the guard test).
- Every guide needs a 1200×630 JPEG share image: `pnpm images:og-guides --guide <id>` renders it from the hero with `@reptiles-ge/img-compression` (`--upload` sends it to the CDN).
- `src/proxy.ts` and client components import `guideArticlePaths.ts` only, never the registry with copy.

## API

The API is a second Worker, `reptiles-api` (Hono on D1 `reptiles-db`), in `src/api/` with its own `wrangler.api.jsonc`. **Before adding or editing anything in `src/api/`, `migrations/api/`, or `wrangler.api.jsonc`, read `.agents/skills/api/SKILL.md`.** Its rules are binding.

- Layout: `app.ts` mounts one sub-app per resource from `routes/` under `/v1/`; SQL only in `db/`; input only through `validate()` and Zod schemas; errors only through `ApiError` / `lib/errors.ts`.
- `src/api/structure.test.ts` fails on any break of that layout. Do not weaken it.
- Species content is written only through `PUT /v1/admin/species/:id` and approved drafts (validated, versioned, revisioned). Species writes do not clear any cache. There are two caches, the API edge cache and the site's Response Store (pages and the site's API fetches). Every clear moves the API to a new cache generation in D1 (`api_cache_generation`, migration `0030`; each isolate remembers it for `CACHE_GENERATION_TTL_MS`, 5 s, so a cache hit reads no D1), waits that long, then purges the site store (`/api/revalidate`) by scope. **Species profile pages stay cached until their own species is cleared** (owner decision, 2026-11-29): `src/worker.ts` renders a profile page in the scope `species:<id>` (`src/lib/siteCacheScope.ts`, from the build-time slug table), so the page and its fetches carry only that tag. A species row's **Clear cache** purges `species:<id>` (that species in four locales); **Clear species lists** purges `species` (hubs, indexes, atlas, home, every page but the profiles); a status change purges the lists and that species, so a newly published species appears on its hub at once and the other profiles keep their cache; news and author buttons and the scheduled clear purge `species`, `authors` and `news` (still not the profiles). Only the **Cache** page buttons and a deploy empty everything (`purgeSiteCache()`). The route answers 503 and the API 502 when Cloudflare refuses a purge. Shared layout data on profile pages (footer counts, the language-switch list) stays as it was until that species is cleared, a full clear or a deploy (owner decision). Draft merges clear no cache at all: the site shows a merge after that species' **Clear cache** (owner decision, November 2026). Author writes and news saves and status changes do not clear at once either: they schedule one clear (`pending_cache_clear`, migration `0031`), and a five-minute cron on the API runs it 15 minutes after the last change, at most an hour after the first. A news, author or Cache page button clears at once and drops the scheduled clear. See "Clearing caches" in the API skill. Never give a profile page a shared tag, and never purge `species` from a profile page's clear.
- Nothing warms the page cache: there is no warm workflow, no warm after an admin clear and no IndexNow submission (removed November 2026). Each page fills the cache on its first request after a deploy or a clear. A cache MISS answers `no-store, must-revalidate` from `@vinext/cloudflare` while the page is being admitted; `src/lib/responseCacheControl.ts` rewrites it on HTML pages and RSC payloads to the HIT value `private, max-age=0, must-revalidate`, so both send the same `Cache-Control` and keep the per-request nonce.
- Public reads are for registered API clients: `X-Api-Key` checked by `requireApiKey`, switched by `API_KEY_MODE` (`off` / `log` / `enforce`). The site sends `SITE_API_KEY` from the server only. Admin, auth, docs and views need no key; ratings accept only `SITE_API_KEY`.
- `reptiles.ge/docs` and `reptiles.ge/v1/docs/openapi.json` show the API's Scalar reference without a redirect: `src/worker.ts` hands those two paths to `reptiles-api` through the `API` service binding (`src/lib/apiDocsProxy.ts`) before vinext runs, so the site CSP, nonce and cache headers never touch them. The API's own headers pass through. Every other `/v1/*` path stays on the site, and `/v1/docs` 301s to `/docs` in `src/proxy.ts`; Try it works only on `api.reptiles.ge/v1/docs` (CORS refuses `X-Api-Key` cross-origin). Agents find the API through `/.well-known/api-catalog` (RFC 9727 linkset, `src/lib/apiCatalog.ts`), the `Link` header on `/developers` (`service-desc`, `service-doc`, `api-catalog`) and the llms.txt secondary resources; the paths live in `src/lib/apiDocsPaths.ts`.
- The image catalog lives in D1 too: `optimized_images` (migration `0016`, the AVIF/WebP sizes the site renders), `image_manifest` (`0029`, the optimizer's per-key record: source hash, config fingerprint, every derivative) and `schema_image_crops` (`0029`, the 16:9 / 4:3 / 1:1 JPEG crops for `ImageObject`). There is no committed `image-manifest.json`, `optimizedImages.generated.ts` or `schemaImages.json` any more. `pnpm images:compile` (first step of `compile`; `news:import` checks heroes against it) reads `GET /v1/images` and `GET /v1/images/schema-crops` into the gitignored `src/data/optimizedImages.api.generated.ts`, the only source for `src/data/optimizedImages.ts` and `src/data/schemaImages.ts`. `pnpm images:optimize` and `pnpm images:schema --upload` read and write the catalog through `/v1/admin/images/manifest` and `/v1/admin/images/schema-crops` (write token, `API_WRITE_TOKEN` in `.env.local`); every write empties the API edge cache (new cache generation), and the site serves the new sizes on its next deploy. Tests read the frozen snapshot `tests/stubs/optimizedImagesApiGenerated.ts` (vitest alias), never the live catalog. One-time move of the old committed files: `pnpm images:import --ref <commit>` (`scripts/import-image-catalog.ts`).
- Backups: the Workflow `reptiles-backup` in the API Worker runs every day at 04:00 Tbilisi time. It exports D1 to `reptiles-backups` as a gzipped SQL dump (kept 90 days) and copies `reptiles-cdn` into `reptiles-cdn-replica` (never deletes). See "Backups" in `.agents/skills/api/SKILL.md`.
- Daily cleanup: a cron trigger on the API Worker (`5 0 * * *` UTC, 04:05 Tbilisi time) deletes expired admin sessions and the view salts and visitor hashes of past days. See "Daily cleanup" in `.agents/skills/api/SKILL.md`.
- Scheduled cache clear: a second cron trigger on the API Worker (`*/5 * * * *`) runs a scheduled clear once it is due (`lib/scheduledCacheClear.ts`, dispatch in `lib/scheduledTasks.ts`). See "Clearing caches" in the API skill.
- Every species page and list loads its content from `api.reptiles.ge` on the server (`src/lib/speciesProfileApi.ts`, `speciesCatalogApi.ts`, `speciesFieldRecordsApi.ts`), with no client loaders.
- D1 is the source of truth for species (`0002_species.sql`, `0005_species_field_records.sql`). Species MDX was deleted in S5.
- Photo authors live in D1 too (`0006_authors.sql`): every photographer is an `authors` row, `is_contributor` marks the ones with a contributor page, and photos link to them through `author_aliases`. The site reads contributors from `/v1/contributors` in one request per render (`getContributors(locale)`, which `getContributorDirectory(locale)` and the home page also use, and `getContributor(slug, locale)` on a contributor page, in `src/lib/authorsApi.ts`). Load them only where a credit or contributor is shown: news cards go through `loadNewsVisuals` (`src/lib/newsVisualLoader.ts`), which asks for the catalog and contributors only when an article has no image of its own and links a photo credit to a contributor page by its `authorId` (`creditContributor` in `src/lib/contributorCredits.ts`). There is no contributor list in code; add or edit one through the admin API.
- Migrations are add-only (`migrations/api/NNNN_name.sql`) and never run on their own: not from `dev`, build, deploy, or CI. Apply them by hand with `pnpm db:migrate` (local) or `pnpm db:migrate:remote` (production, owner asks only; it runs `PRAGMA optimize` afterwards so new indexes get planner statistics).
- Secrets live in `.dev.vars` (gitignored) and `wrangler secret`. Never in code, config, or chat.
- The browser posts site ratings to the site's own `/api/rating` (`src/app/api/rating/route.ts`), never to the API: the browser holds no key. That route checks the origin and the body, then forwards to `https://api.reptiles.ge/v1/ratings` on the server with `SITE_API_KEY` and the visitor's IP, country, user agent and language (`X-Visitor-Ip`, `X-Visitor-Country`, `src/lib/visitorHeaders.ts`). The API accepts ratings only with `SITE_API_KEY` (`requireSiteKey`), checks the origin, rate-limits, stores in D1, and sends the Telegram notice. The site route has no D1, limiter or Telegram code.
- Views are counted from the browser (`PageViewBeacon` in the locale layout → `POST /v1/views`), because cached pages never reach the server. The site shows nothing new; only the admin sees the counts. A page is its internal pathname with species and quizzes named by id (`/snakes/macrovipera-lebetina`, `/regions/kakheti`). A species or news page counts its species or article (the number the profile and article show). Per-page counts (`page_views`) are turned off: the table stays, nothing new is written. On landing from outside the site the beacon also sends the referrer host, `utm_source` and a click id (`fbclid`, `gclid`, …), and the API counts the visit under a source (`src/lib/trafficSource.ts`: google, facebook, chatgpt, direct, other, …) with its landing page and the visitor's country (Cloudflare `cf-ipcountry`). One visitor counts once per species or article and once per source per day (Tbilisi time, from local midnight), identified by a daily-salted hash that is deleted the next day. See "View counts" in `.agents/skills/api/SKILL.md`.

## Admin app

`admin.reptiles.ge` is a third Worker, `reptiles-admin`, in `src/admin/`: a Vite + React single-page app with antd, built by `vite.admin.config.ts` into the gitignored `dist-admin/` and served as static assets (`wrangler.admin.jsonc`, SPA fallback). Its build and deploy are separate from the site's.

- **CSS-in-JS exception:** antd (CSS-in-JS) is allowed only in `src/admin/`. ESLint (`@typescript-eslint/no-restricted-imports`) fails on `antd` or `@ant-design/*` anywhere else in `src/`, so it never reaches the reptiles.ge bundle. The site stays Tailwind only. The same rule keeps `@tiptap/*` (the news body editor) in `src/admin/`, and `src/admin/` has its own plain CSS file (`newsEditor.css`) for the editor.
- **Sign-in:** admins sign in against the API (`/v1/auth/login`, users in D1, an `HttpOnly` session cookie; see "Admin users and sessions" in `.agents/skills/api/SKILL.md`). The app talks to the API only through `src/admin/apiClient.ts` (`createApiClient` with `credentials: "include"`). `vite.admin.config.ts` passes only `NEXT_PUBLIC_API_ORIGIN`, `NEXT_PUBLIC_SITE_URL` and `VERCEL_ENV` to the browser.
- There is no sign-up. The owner creates an admin with `POST /v1/admin/users` and the write token.
- **Pages:** every page has its own pathname (`SECTIONS` in `src/admin/Dashboard.tsx`, History API router in `src/admin/router.ts`, no router dependency). `/` redirects to `/species`; an unknown path shows a 404 page. Production serves `index.html` for every path (`not_found_handling: single-page-application`). "Species" (`/species`, `src/admin/SpeciesPage.tsx`) lists every species from `GET /v1/admin/species` (admin session only) with search, group and status filters, a per-row **Clear cache** (that species' pages only) and a **Clear species lists** button (every page but the profiles). Species can be ticked (across pages) and given one status together with **Set status** (`POST /v1/admin/species/status`, at most 25 per request, the page sends larger selections in batches; each species is saved on its own, a refused one is reported and skipped; the lists and the changed species are cleared afterwards). A species name opens `/species/:id` (`src/admin/SpeciesDetailPage.tsx`) with a status picker in the header (draft, published, unpublished, after confirmation; `POST /v1/admin/species/:id/status`, which clears the lists and that species' pages) and **Photos** (covers and gallery from `GET /v1/admin/species/:id`; a photographer with an `authorId` links to their author page; **Add photos** uploads new gallery photos, see below; each gallery photo has **Edit** for its credit and **Delete**, `POST /v1/admin/species/:id/photos/credit|delete`; gallery rows reorder by drag and drop or ↑ ↓, `POST /v1/admin/species/:id/photos/reorder`, and the species page shows the first 5; **Cover** previews the photo in the profile header at phone, tablet and desktop size next to the current covers and makes it the desktop, mobile or both covers, `POST /v1/admin/species/:id/photos/set-cover`; a new desktop cover gets its 1200×630 `og/` share image from the API in the background, see "Cover OG images" in the API skill; none of them clears the cache), **Texts** and **Locations** (`GET /v1/admin/species/:id/field-records`) tabs. Every admin page reads only `/v1/admin/*` endpoints. "News" (`/news`, `src/admin/NewsPage.tsx`) lists every news article from `GET /v1/admin/news` (admin session only), drafts included, newest first, with search, status and series filters, a per-row **Clear cache** action (`POST /v1/admin/news/:slug/revalidate`) and a **Clear news cache** button next to search (`POST /v1/admin/news/revalidate`); like every clear button, both empty the whole API and site cache. A title opens `/news/:id` (`src/admin/NewsDetailPage.tsx`), the article editor. "Authors" (`/authors`, `src/admin/AuthorsPage.tsx`) lists authors from `GET /v1/admin/authors`, one page at a time (search, filters and paging run on the API through `usePagedList`; see "Pagination" in `.agents/skills/api/SKILL.md`); a name opens `/authors/:id` (`src/admin/AuthorDetailPage.tsx`: Profile, Texts and Photos tabs from `GET /v1/admin/authors/:id` and `/:id/photos`). The list is sorted contributors first, with search, page, kind and role filters, a per-contributor **Clear cache** (`author:<id>`) and a **Clear authors cache** button (`authors`, most of the site). "Drafts" (`/drafts`, `src/admin/DraftsPage.tsx`) lists species drafts from `GET /v1/admin/drafts` with a pending / approved / rejected switch and marks stale ones; a draft opens `/drafts/:id` (`src/admin/DraftDetailPage.tsx`) with every changed field, live against proposed, changed words marked (`src/admin/textDiff.ts`), and **Merge** / **Reject** (`POST /v1/admin/drafts/:id/merge|reject`). Merge saves the draft as a new version and clears no cache (the site shows it after **Clear cache**); a stale draft can only be rejected. On the pending list, ready drafts can be ticked and merged together with **Merge selected** (`POST /v1/admin/drafts/merge`, `{ draftIds }`, at most 25 per request; the page sends larger selections in batches of 25). Each draft is merged on its own, a stale or decided one is reported and skipped, and no cache is cleared. "Cache" (`/cache`, `src/admin/CachePage.tsx`) lists the page groups from `GET /v1/admin/site/pages` (registry in `src/lib/sitePageGroups.ts`) with a **Clear cache** per group (`POST /v1/admin/site/pages/:id/revalidate`); every group now clears the whole API and site cache. When a clear is scheduled, the page says by when (`GET /v1/admin/site/cache-clear`). "Ratings" (`/ratings`, `src/admin/RatingsPage.tsx`) lists site ratings with feedback from `GET /v1/admin/ratings`, newest first, with a star filter, feedback search and an all-time summary. "Views" (`/views`, `src/admin/ViewsPage.tsx`) lists species and news pages by their counted views from `GET /v1/admin/views`, one page at a time through `usePagedList`, most viewed first, with a date range picker (`from`/`to` in the address; empty is all time, with Today, 7 days and 30 days presets), a kind filter, search and the period's total. "Page views" (`/page-views`, `src/admin/PageViewsPage.tsx`) lists every page by its views from `GET /v1/admin/page-views`, with the same date range picker, a language filter, path search and the total; it shows only counts gathered before per-page counting was turned off. "Sources" (`/sources`, `src/admin/TrafficSourcesPage.tsx`) lists visits from outside by source, referrer and landing page from `GET /v1/admin/traffic-sources`, with a country column (flag and name), a button per source (visits and share, click to filter), the date range picker, a language filter, a country filter with visits per country, and search; the date range and language controls live in `src/admin/ViewFilters.tsx` (presets in `src/admin/viewRange.ts`). "API keys" (`/api-keys`, `src/admin/ApiKeysPage.tsx`) lists API keys from `GET /v1/admin/api-keys` and creates (key shown once) and revokes them; see "API keys" in `.agents/skills/api/SKILL.md`. A 401/403 sends the admin back to sign-in. `src/admin/apiClient.ts` is the one API client; `session.ts`, `species.ts`, `drafts.ts`, `news.ts`, `authors.ts`, `ratings.ts`, `views.ts` (content views, page views and sources), `site.ts` and `apiKeys.ts` call it (`adminResponse.ts` checks list and cache responses). Every list page (Species, News, Drafts, Authors, Ratings, Views, Page views, Sources, API keys) loads one page at a time: search, filters and paging run on the API through `usePagedList` (see "Pagination" in `.agents/skills/api/SKILL.md`). They share the list shell (`AdminListView.tsx`, `usePagedList.ts`, `listColumns.tsx` in `src/admin/`); both cache buttons use `src/admin/ClearCacheButton.tsx`.
- **URL:** `admin.reptiles.ge` is a Custom Domain in `wrangler.admin.jsonc`, so `pnpm deploy:admin` attaches it (Cloudflare creates the DNS record and certificate). `workers_dev` and `preview_urls` stay off, so it has no other URL. Deploy the admin only after the API with migration `0009` is live, and from a checkout of `staging` or `main`, never a feature branch.
- `src/admin/public/_headers` sends `X-Robots-Tag: noindex, nofollow`, `X-Frame-Options: DENY`, `nosniff` and `no-referrer` on every response.
- **Photo upload:** **Add photos** compresses each photo in the browser (a Web Worker with WASM mozjpeg, libavif, libwebp and lanczos3 resize, `src/admin/photoCodecs.ts`) with the settings and width ladder of `src/lib/photoDerivatives.ts`, the same ones `@reptiles-ge/img-compression` uses for the CLI: a JPEG q92 original (PNG when it has transparency), and AVIF q60 4:4:4 effort 4 plus WebP q82 effort 5 at 320–2400 px. `POST /v1/admin/species/:id/photos` checks the files, stores them in R2 (`reptiles-cdn`) and adds the photo to the end of the gallery (see the API skill). It never clears the cache: press **Clear cache** when the batch is done. The site reads the AVIF/WebP sizes of uploaded photos from `GET /v1/images` at build time (`pnpm images:compile`, part of `compile`, gitignored `src/data/optimizedImages.api.generated.ts`), so until the next deploy a new photo is served as its JPEG. The **iNaturalist observation** field at the top of the dialog takes an observation URL and fills in its first photo and the credit (photographer login, place, date, coordinates unless hidden, photo link, Georgia flag). The browser reads the observation from `api.inaturalist.org` (it answers 429 to Workers) and `POST /v1/admin/species/:id/photos/inaturalist` downloads only the photo; check the Georgian fields, then upload as usual. **Find photos** next to it (`src/admin/PhotoCandidatesButton.tsx`, `photoCandidates.ts`) searches iNaturalist from the browser for research-grade photos of the species, taken in Georgia or elsewhere, most favourited first, with Georgian photos first and at most two per observer before the rest. It shows the gallery count against the target of 8 and filters by licence (any Creative Commons by default). **Add** opens the upload dialog with that photo, its credit and Taken in Georgia set from the observation. **Save** puts a candidate on a shortlist at the top of the same dialog (`SavedCandidates.tsx`, `useSavedCandidates.ts`), kept per species in the browser's `localStorage`; drag the cards to rank them, and **Add** or **Unsave** from there. **Bulk create** under the shortlist (`src/admin/BulkCreateButton.tsx`) opens one dialog with a credit form per saved photo, in rank order, each filled in from its observation; one **Upload** compresses the photos at the same time (up to six Web Workers, one fewer than the CPU cores) and posts each one as soon as it is compressed, without waiting for the others, each with its own credit. The API keeps parallel uploads apart (see "Photo uploads" in the API skill); when they are done the dialog restores the shortlist order with `photos/reorder`, warns if it cannot, and keeps failed photos to send again. A rate-limited request (429) waits and tries again. Both upload dialogs share `src/admin/photoUploadKit.tsx`.
- **Species sound:** the **Audio** tab of a species has **Find sounds** (`src/admin/XenoCantoSoundsButton.tsx`, `sounds.ts`). The browser searches xeno-canto API v3 directly (xeno-canto blocks Cloudflare's egress, so the API cannot), with the admin's own xeno-canto key, asked for once and kept only in that browser's `localStorage`. One card per recording shows the sonogram, quality, type, recordist, place, date, duration, format and licence. **Listen** downloads the file from xeno-canto in the browser, shows its size (KB/MB) and plays it. **Add** (with a confirmation when the species already has a sound) encodes a WAV or other non-MP3 to MP3 in the browser (`audioEncode.ts`, `@breezystack/lamejs`) and posts it to `POST /v1/admin/species/:id/audio`, which stores it on the CDN under `audio/` and sets the species sound. It does not clear the cache: press **Clear cache** afterwards.
- Never put `API_WRITE_TOKEN` or any other secret in admin browser code.
- `pnpm deploy:admin` runs only when the owner says so. The order is `pnpm db:migrate:remote`, `pnpm deploy:api`, create the first admin (`POST /v1/admin/users`), then `pnpm deploy:admin`.
- **Text editing:** species, authors and news edit their text in the admin app; photos, sources and structure are view-only there. Every editor shares `src/admin/TextEditKit.tsx`: a locale switch with a dot on each changed locale, the Georgian text as a reference under each field in the other locales, a sticky save bar with a change summary, Discard, a browser warning on unsaved changes, and the API's refusal details. Species (`SpeciesTextsEditor.tsx`) saves each changed locale in turn through `POST /v1/admin/species/:id/texts`, with a photo panel beside the fields and a preview of `[label](target)` links. Authors (`AuthorTextsEditor.tsx`) save every locale's name, bio and meta description at once. News (`NewsDetailPage.tsx`) has the title, dek, lead and meta fields, a TipTap body editor (`NewsBodyEditor.tsx`, schema in `newsEditorExtensions.tsx`) and a **Preview** tab. The body shows every photo in place with its alt text and credit; a structure lock refuses any change that adds or removes a section or moves or deletes a photo. Links are typed: web, species, region, animal section (only the article's related ids, as the API requires), contributor and news index, plus scientific names. `newsDoc.ts` converts `NewsMark` paragraphs to the editor document and back without loss (tested on every article). A save does not clear the site cache; each editor offers **Clear cache** after saving.
- Until features move over, the working admin is still the local `/admin` in the site (`pnpm dev`).
- Local: `pnpm db:migrate`, `pnpm dev:api` (with `ALLOWED_ORIGINS` including `http://localhost:3002` and an `API_WRITE_TOKEN` in `.dev.vars`), then `NEXT_PUBLIC_API_ORIGIN=http://localhost:8787 pnpm dev:admin`.

## Quiz

- Registry: `QUIZ_INDEX` in `src/lib/quizzes.ts`. Live: `snake` (`romeli-gvelia` / `which-snake`) and `lizard` (`romeli-xvlikia` / `which-lizard`). Turtle stays `soon` (no href, no URL).
- Engine: `src/lib/snakeQuiz.ts`. Snake pool = published snakes; glass lizard must never be a snake option (`isSnakeSpecies`). Lizard pool = published lizards, including the glass lizard. Darevskia stay separate species; colour is not ID.
- Landing is indexable. Question / score / session are **client state** — never add `/quiz/.../result` or query-param indexable modes.
- Intent: snake quiz owns `რომელი გველია`. Lizard quiz owns `რომელი ხვლიკია` — not `/xvlikebi/identifikacia` (`ეს რა ხვლიკია?`). Do not add `/quiz/gvelis-amocnoba` or a lizard-identify quiz slug. Do not clone quiz page folders.
- A further live quiz still needs a new registry entry + unique intent.

## News

- There is no news MDX in the repository and no compiled news table. News lives in D1 and is served by `reptiles-api`; every page reads D1 through `src/lib/newsApi.ts`: the article (`getNewsArticle`), the index and archive (`getNewsListArticles`, `getNewsListArticlesPage`), the hub, species, region and series blocks (`getNewsListArticlesForHub` / `ForRegion` / `ForSpecies` / `InSeries`), the sitemap, the Atom feeds, the llms files and the search index (`getNewsSummaries`); scripts take every published article with `getNewsArticles`. `src/data/news.ts` holds only pure helpers. Tests read the frozen snapshot `tests/fixtures/newsArticlesSnapshot.ts` through `tests/fixtures/newsSeed.ts` (the former getters) and the SQLite seed behind the MSW API; they never read production data. A new article needs its D1 rows to get a page, a place in the list and those entries; see `docs/NEWS-D1-MIGRATION.md`.
- New article: write `{ka,en,ru,tr}.mdx` in the gitignored inbox `.news/<slug>/` (or any folder, `--dir <folder>`), then `pnpm news:import <slug> --publish` (first with `--dry-run`) checks it and puts it in D1 as a new version. The import runs the same checks the compile step used to: slug rule, AVIF/WebP ladder for every photo (upload the originals to the CDN, then `pnpm images:optimize:news`, which reads the inbox articles as well as the published ones; `pnpm images:schema --upload` does too), page talk, hero size, and the API validates the record (`src/api/schemas/newsRecord.ts`, `newsRules.ts`). The MDX is not committed; delete the inbox folder once the article is in D1. The order of articles with the same `publishedAt` is their D1 `position` (newest import last). Only the owner runs the import against production.
- KA frontmatter owns the shared data: `slug`, `status`, `publishedAt`, `updatedAt`, `related{Hub,Region,Species}Ids`, `sources`, `image`, `gallery` (src, `alt`, credit, size, `plate`, `fromAtlas`). Every locale has `title`, `dek`, `lead`, `metaTitle`, `metaDescription`. `en`/`ru`/`tr` translate the text and give only `{ src, alt }` for `image` / `gallery` (matched by `src`). Do not copy the photo list.
- Body: each `## heading` is a section, each paragraph a block, `<Figure src="…" />` on its own line a figure. Inline marks: `<Species id="…">label</Species>`, `<Region id="…">`, `<Hub id="…">`, `<CreditAuthor slug="…">`, `<NewsIndex>label</NewsIndex>`, `<Sci>Latin name</Sci>`, and `[label](https://…)` for external links. Escape a literal `\`, `<`, `{`, `}`, `[` or `]` with `\`. Anything else fails the import.
- `src/lib/newsRules.ts` (checked by the API on every write) requires that every locale has the same figures in the same order and the same section count, and that every linked species, region, hub and contributor exists.
- Public URLs: `/news`, `/news/{slug}` (KA unprefixed; `/en/news/…`). Do not add `/ka/news` as a live URL — `/ka/…` 301s via `src/proxy.ts`.
- No category or tag archive URLs. Drafts stay out of the public API, sitemap, and `generateStaticParams`.
- Reuse `localeAlternates` / `JsonLd` / sitemap `pageEntry`. Do not invent a parallel blog.
- Do not invent counts, quotes, or species totals beyond the cited source.
- Hero (`image` in KA frontmatter) must be landscape and at least 1200 px wide at the served size (`src/lib/newsHeroImage.ts`); `pnpm news:import` fails for articles from 2026-10-21 on and warns for older ones. Urgent news without a fitting photo: `heroImageException: <reason>` (KA only, at most 3 open, remove it once the hero is replaced).

## SEO

- Unique title / H1 / description. Species: H1 = common name; title often `absolute` (no ` — Reptiles` double suffix).
- `hreflang` via `localeAlternates` / `speciesAlternates` (`x-default` = KA).
- BreadcrumbList on cluster and species pages. No FAQPage on guides; elsewhere FAQPage only if the FAQ is visible.
- Bite pages use the guide-article `Article`, never `MedicalWebPage` or other medical schema.
- The Organization node lives only in the layout graph (`siteGraphJsonLd`); everywhere else use `organizationRef()`. Authorship stays with the organization. No `HowTo`, no home `Dataset`.
- `www.reptiles.ge` → apex 301. API routes send `X-Robots-Tag: noindex`.
- Markdown for agents: the zone is on the Free plan, so Cloudflare's own converter is off. `src/worker.ts` answers `Accept: text/markdown` (preferred over `text/html`) itself through `src/lib/markdownNegotiation.ts`, in the same format: front matter from `title` / `description` / `og:image` meta tags plus `url` (the page's canonical) and `lang`, body without `head`, `header`, `footer` and scripts, JSON-LD in a closing `json` block, `Content-Type: text/markdown; charset=utf-8`, `Vary: Accept`, `X-Markdown-Tokens`, and `Content-Signal` from `robotsTxt.ts`. HTML pages send `Vary: Accept` too. It converts the rendered page and adds nothing to it. `{path}.md` (`/index.md` for the home page, `{path}/index.md` too) answers the same Markdown for agents that cannot set `Accept`, and a redirect from it keeps the `.md`; every HTML page advertises it with `Link: <{path}.md{query}>; rel="alternate"; type="text/markdown"`, and every Markdown response sends `rel="canonical"` to the page's own canonical. `/llms.txt` and `/llms-full.txt` send no `Link` header. The home search form (`FinalCTA.tsx`) and the atlas search (`AtlasToolbar.tsx`, which submits only when an agent invokes it) are the read-only WebMCP tool `search_species`, with copy under `search` in messages.

## Maintenance mode

Kill-switch only; normal deploys are atomic and need none. `src/worker.ts` answers before the app runs, so it works when the app is broken.

- On: set the Worker variable `MAINTENANCE_MODE` to `on`. Off: `off`. Nothing switches it off automatically — a 503 that lasts more than a day or two costs rankings, so turn it off as soon as the work is done.
- Every URL answers `503` + `Retry-After` + `Cache-Control: no-store` at its own address. Never a redirect, a `200`, a `noindex`, or a `robots.txt` disallow. `/robots.txt` stays live.
- Team bypass: secret `MAINTENANCE_BYPASS_TOKEN`, sent as the `maintenance_bypass` cookie or `x-maintenance-bypass` header.
- Copy for all four locales lives in `src/lib/maintenance.ts` (inline, no app imports). A git deploy resets the variable to the value in `wrangler.jsonc`.

## Releases

**Before cutting a release or writing release notes, read `docs/RELEASING.md`.**

- A release is a `vMAJOR.MINOR.PATCH` tag plus a GitHub Release on a `main` commit that is already live. It is not a deploy; `main` deploys on every push.
- Only the owner decides when to release. Never cut one unprompted, never move or delete a tag.
- The tag is the version. Do not bump `package.json` or add a `CHANGELOG.md`.
- The footer version comes from the latest tag at build time (`scripts/compile-release-version.ts` → gitignored `src/data/releaseVersion.generated.ts`). Do not hardcode it.
- Label every pull request into `staging` (`enhancement`, `content`, `bug`, `documentation`, `dependencies`); label `Staging to main` pull requests `skip-changelog`.
- Any work on a specific page's text, internal links, or photos (upload, replace, reorder) gets the `content` label, even when it is a correction.

## Commands

```bash
pnpm dev                  # compile (news, content dates, slug table, images), then next dev
pnpm build
pnpm lint
pnpm doctor               # React Doctor health scan
pnpm doctor:changed       # only issues introduced vs the base branch
pnpm doctor:check         # fails unless the React Doctor score is exactly 100
pnpm content:compile      # content dates and release version
pnpm slugs:compile        # slug table from the API card catalog
pnpm images:compile       # image catalog (AVIF/WebP sizes, schema crops) from GET /v1/images and /v1/images/schema-crops
pnpm news:import <slug> [--dir <folder>] [--dry-run] [--publish]   # news MDX from the .news/ inbox → D1
pnpm species:draft pull <id> / push <id> --summary "…" [--dry-run]   # AI species edits as drafts
pnpm species:draft scan [<id> …]   # live records: source names, source framing, page talk, unresolved links
pnpm i18n:check           # locale key parity + ICU argument check (KA is the source)
pnpm i18n:usage           # fails on any unused or undefined key; filters i18n-check's dynamic-key false positives
pnpm test:coverage        # vitest with v8 coverage; fails below the thresholds in vitest.config.ts
pnpm cpd                  # jscpd copy-paste scan, fails on any clone (threshold 0)
pnpm dev:api              # API Worker on :8787 (local D1; never applies migrations)
pnpm db:migrate           # apply API migrations to the local D1 (by hand only)
pnpm db:seed:local        # load the test seed into an empty local D1
pnpm dev:admin            # admin app (Vite) on :3002
pnpm build:admin          # admin app → dist-admin/
pnpm preview:admin        # build, then serve dist-admin/ with wrangler dev on :3003
```

`pnpm typecheck` (`tsc --noEmit`) after routing or catalog changes (run `pnpm compile` first if a generated file is missing).

Tests: `src/**/*.test.ts` run in Node (network mocked with MSW, `tests/msw/server.ts`; an unhandled request fails the test). `src/**/*.test.tsx` run in happy-dom with Testing Library and the same MSW server; `tests/setup/happyDomEnvironment.ts` keeps Node's `fetch`, `Request`, `Response`, `Headers` and `AbortController` so MSW sees every request. Every component counts toward coverage. `vitest.config.ts` sets per-glob thresholds (`src/lib/**`, `src/data/**`, a lower floor for `src/components/**`) on top of the global one; raise a floor when coverage grows, never lower it. `coverage.exclude` lists only untested dev/admin files and thin route files. `src/lib/coverageConfig.test.ts` fails on an entry that matches no file or a listed file that has a test.

## Open work (do not assume done)

- Georgia-field photo verification (`photoConfidence: georgia-field` needs photographer + Georgia locality; do not tag generic CDN images).
- Conservation cluster pages — not implemented; do not link them.
- Further quizzes (turtle / amphibian / venomous-practice) — only after a unique intent slot and the existing registry.
- Region fauna is incomplete by design where the paper names no admin unit.

## Do not

- Commit or hand-edit `src/data/speciesSlugs.generated.ts` or the other `*.generated.*` files (gitignored; `predev` / `prebuild` writes them).
- Add species MDX or another file-based species source. Species content changes go through the API.
- Fill empty scientific fields with plausible prose.
- Add `middleware.ts` (use `src/proxy.ts`).
- Add `redirects()` to `next.config.ts`. Production runs on vinext, which never applies it; every 301 lives in `src/proxy.ts`.
- Call next-intl server APIs with an implicit locale (`getTranslations("ns")`, `getLocale()`, `getMessages()`), call `setRequestLocale` outside a `[locale]` layout or page, or render the RSC `Link` from `@/i18n/navigation` in a layout-level server component (use `LocalizedLink`). On vinext an implicit locale falls back to `headers()` and makes every page uncacheable. ESLint enforces the first rule.
- Ship one-locale copy or one-locale MDX.
- Read `process.env` directly for the variables in `src/lib/env.ts`; use `publicEnv()` / `serverEnv()` (Zod-validated, checked at startup in `instrumentation.ts`). Exempt: a literal `process.env.NODE_ENV === "production"` check (and `NEXT_RUNTIME` in `instrumentation.ts`). The bundler inlines it, so dev-only code (axe, admin, Sentry sampling) drops out of production and client bundles; `publicEnv()` would keep it. Use `publicEnv()` when the code needs any other variable.
- Index quiz results or duplicate identify-guide intent on a new quiz slug.
- Treat `CONTENT-ROADMAP.md` / `QUIZ-MODULE-AUDIT.md` as current — they were removed as stale.
