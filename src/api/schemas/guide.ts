import { z } from "zod";

import { GUIDE_ARTICLE_PATHS } from "@/data/guideArticlePaths";
import { GROUP_HUBS } from "@/lib/groupHubs";

const text = z.string().min(1);
const localized = <T extends z.ZodType>(value: T) =>
  z.strictObject({ en: value, ka: value, ru: value, tr: value });
const list = z.strictObject({
  items: z.array(text),
  ordered: z.boolean().optional(),
});
const url = z.url({ protocol: /^https?$/ });
const image = z.strictObject({
  alt: localized(text),
  credit: localized(text).optional(),
  creditUrl: url.optional(),
  height: z.int().positive(),
  license: z.strictObject({ name: text, url }).optional(),
  src: z
    .string()
    .regex(/^(?:\/images\/guides\/|https:\/\/cdn\.reptiles\.ge\/)[^\s]+$/),
  width: z.int().positive(),
});
const section = z.strictObject({
  heading: text,
  image: text.optional(),
  list: list.optional(),
  paragraphs: z.array(z.string()),
  table: z
    .union([
      z.strictObject({
        headers: z.tuple([text, text]),
        rows: z.array(z.tuple([z.string(), z.string()])),
      }),
      z.strictObject({
        headers: z.tuple([text, text, text]),
        rows: z.array(z.tuple([z.string(), z.string(), z.string()])),
      }),
    ])
    .optional(),
});

export const guideCopySchema = z
  .strictObject({
    description: text,
    faq: z.array(z.strictObject({ answer: text, question: text })),
    intro: text.optional(),
    metaTitle: text,
    notice: text.optional(),
    quickActions: z
      .strictObject({
        heading: text,
        items: z.array(text),
        links: z
          .array(z.strictObject({ heading: text, label: text }))
          .optional(),
        warning: text,
      })
      .optional(),
    quickSteps: z
      .strictObject({ heading: text, items: z.array(text) })
      .optional(),
    sections: z.array(section).min(1),
    summary: text,
    title: text,
  })
  .describe("The full text of a guide in one locale.");

export const guideIdSchema = z
  .string()
  .max(120)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
export const guideParam = z.object({ id: guideIdSchema });

const articleMetadata = z.strictObject({
  hero: image,
  heroPosition: z
    .string()
    .regex(/^-?\d+(?:\.\d+)?% -?\d+(?:\.\d+)?%$/)
    .optional(),
  id: guideIdSchema,
  images: z.record(text, image).optional(),
  messageKey: text.optional(),
  ogImage: z
    .string()
    .regex(
      /^(?:(?:https:\/\/cdn\.reptiles\.ge(?:\/v2)?)?\/og\/images\/guides\/[^\s]+\.jpg)$/,
    ),
  parentHub: z.enum(Object.keys(GROUP_HUBS) as (keyof typeof GROUP_HUBS)[]),
  pathname: z.union([
    z.enum(GUIDE_ARTICLE_PATHS),
    z.string().regex(/^\/guides\/[a-z0-9]+(?:-[a-z0-9]+)*$/),
  ]),
  profileSpeciesIds: z.array(guideIdSchema).optional(),
  relatedGuideIds: z.array(guideIdSchema).optional(),
  relatedSpeciesIds: z.array(guideIdSchema).optional(),
  search: z.strictObject({
    icon: z.enum([
      "atlas",
      "contact",
      "guide",
      "hub",
      "identify",
      "info",
      "map",
      "news",
      "safety",
      "yard",
    ]),
    keywords: z.array(text),
    rank: z.number().optional(),
    subtitle: localized(text),
    title: localized(text),
  }),
  sources: z.array(
    z.strictObject({ name: text, supports: localized(text), url }),
  ),
});

export const guideMetadataSchema = articleMetadata.describe(
  "Routing, images, search and sources for a guide.",
);
const guideArticleSchema = articleMetadata.extend({
  copy: localized(guideCopySchema),
});

export const guideInput = z.strictObject({
  article: guideArticleSchema.superRefine((article, ctx) => {
    for (const [locale, copy] of Object.entries(article.copy)) {
      for (const [index, item] of copy.sections.entries()) {
        if (item.image && !Object.hasOwn(article.images ?? {}, item.image)) {
          ctx.addIssue({
            code: "custom",
            message: "Unknown section image",
            path: ["copy", locale, "sections", index, "image"],
          });
        }
      }
    }
  }),
  expectedVersion: z.int().min(0),
  status: z.enum(["draft", "published"]),
});
export const guideSummarySchema = articleMetadata
  .omit({ images: true, sources: true })
  .extend({
    copy: localized(
      guideCopySchema.pick({ description: true, metaTitle: true, title: true }),
    ),
    publishedAt: z
      .string()
      .nullable()
      .describe("Publication time, or null for a never-published guide."),
    updatedAt: z.string().describe("Last content update time."),
  });
export const guideDetailSchema = guideArticleSchema.extend({
  publishedAt: z.string().describe("Publication time."),
  updatedAt: z.string().describe("Last content update time."),
});
export type GuideDocument = z.infer<typeof guideArticleSchema>;
export type GuideMetadata = z.infer<typeof guideMetadataSchema>;
