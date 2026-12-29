---
name: guide-article
description: Use when adding, editing, or reviewing a long-form practical guide article on reptiles.ge (for example "bat in the house" or "wasp nest near your home"). Covers the D1-backed editor, routing, SEO fields and source rules.
metadata:
  version: 1.0.0
---

# Guide articles

Open **Guides** in `admin.reptiles.ge` to create an article or edit an existing one. Enter a stable ID, select the relevant group, and fill in the four locale tabs. New guides use the ID in the localized guide URL. The original guide URLs keep their localized paths.

Save new guides as drafts. When the four translations, photographs and sources have been checked, submit for review. Edits to a published guide also go through **Drafts → Guide drafts**, where an admin can compare and approve or reject them. The site reads the published guide from the API and refreshes it after publication. The **Edit full document** option also exposes tables, FAQs, source credits and inline images.

AI-prepared guide copy stays a draft until the owner reviews it. The API validates the document and its expected version before saving. Do not create source files for new articles.

## Writing for search and AI answers

- **H1 (`title`)**: the question people actually type. For example: `<problem>: what to do?` or `<problem> — what should you do?`. Put the main Georgian term first in KA.
- **`metaTitle`**: unique, about 60 characters (the test allows 21–65). It is used as the absolute `<title>`, so do not add a site suffix.
- **`description`**: 120–160 characters (the test allows 110–165). State the problem, the action, and the safety hook. It must differ from the summary.
- **`summary`**: 2–4 sentences (40–80 words): what to do right now. If there is any medical risk, say to call 112 in Georgia. It renders as the "In short" (მოკლედ) box after the last section, before the FAQ. **Never render it under the H1 or above the hero.** The owner decided this, and the guard test enforces it.
- **`sections`**: 6–12 H2s phrased as real questions or tasks (for example "What should you never do?"). Use one idea per section and short paragraphs. Use `list` for steps (`ordered: true`) or do/don't lists. Headings must be unique; they become `#anchors` in the table of contents.
- **`faq`**: 4–10 real follow-up questions that the headings do not already answer word for word. Each answer is 1–3 self-contained sentences. They stay visible on the page and in `llms-full.txt`. Do not add `FAQPage` schema: Google retired FAQ rich results on 2026-05-07, and the guard test fails if a guide emits it.
- **Internal links**: inside any paragraph, list item, summary, or FAQ answer, `[label](/internal/path)` renders a localized link. Use internal static pathnames from `pathnames.ts` (for example `/mammals`, `/snakes/gvelis-nakbeni`). Use `relatedSpeciesIds` for published profiles only.
- **Species links**: `relatedSpeciesIds` are the species the guide names; they show as cards on the guide and each profile links back to it. `profileSpeciesIds` are species whose profile links to the guide without a card on it: add an id only when that profile's own text already supports the link (for the bat guide, the profile says the species roosts in buildings). Recheck the list when a listed profile's text changes. Use these fields for related profiles and keep the list supported by the sources. `src/data/guideArticles.test.ts` checks the ids against the API catalog and the guide's group.
- **`search.keywords`**: Georgian script, Latin transliteration, EN, RU, and TR. Include colloquial synonyms (for example `კრაზანა` / `ბზიკი`).
- **Alt text**: describe what is visible, in each locale. Do not claim a species, a locality, or "photographed in Georgia" unless it is verified.
- **Parity**: every locale has the same number of sections and FAQs, with images at the same positions. The test enforces this.

## Content integrity (non-negotiable)

AGENTS.md rules apply in full:

- No invented facts, measurements, localities, species counts, or legal or medical claims.
- Every factual or medical claim maps to a `sources[]` entry. Its `supports` line says what that source backs, in all 4 locales.
- Use primary or authoritative sources: government, public-health, extension services, peer-reviewed papers, the Tarkhnishvili et al. 2026 checklist, and species-specific IUCN pages.
- Medical content is educational. Call **112**. No dosing, no treatment protocol, and no `MedicalWebPage` schema.
- Do not identify species from generic photos. Colour is not identification.
- If the evidence is thin, leave the claim out and tell the owner.
