import { z } from "zod"
import { TOPICS } from "./config"

const text = z.string().trim().min(1, "must not be empty")

const positionKeyword = "(?:left|right|center|top|bottom|\\d{1,3}%)"
const objectPosition = z
  .string()
  .regex(new RegExp(`^${positionKeyword}(?: ${positionKeyword})?$`), 'must be a CSS position like "center 30%"')

const imageFile = z
  .string()
  .regex(/^[a-z0-9-]+\.(?:jpg|jpeg|png|webp)$/, "must be a file name like parliament-hill.jpg")

export const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export const issueMetaSchema = z
  .object({
    date: z.string().regex(/^\d{4}-(?:0[1-9]|1[0-2])$/, 'must be "YYYY-MM", for example "2026-11"'),
    topic: z.enum(TOPICS),
    readingMinutes: z.number().int().positive(),
    photo: imageFile,
    photoCredit: text,
    photoPosition: z
      .object({
        desktop: objectPosition,
        phone: objectPosition,
        card: objectPosition,
        cardPhone: objectPosition,
        related: objectPosition.optional(),
      })
      .strict(),
    shareImage: imageFile.optional(),
    related: z
      .array(z.string().regex(slugPattern, "must be an issue folder name"))
      .length(3, "must list exactly 3 issues"),
    draft: z.boolean(),
  })
  .strict()

const blockSchema = z.discriminatedUnion("type", [
  z.object({ type: z.literal("paragraph"), text }).strict(),
  z.object({ type: z.literal("why"), text }).strict(),
  z.object({ type: z.literal("quote"), text, attribution: text }).strict(),
  z.object({ type: z.literal("list"), items: z.array(text).min(1) }).strict(),
  // Editor's note shown as a dashed box. Only allowed while draft is true.
  z.object({ type: z.literal("placeholder"), text }).strict(),
])

export const issueContentSchema = z
  .object({
    title: text,
    summary: text,
    excerpt: text,
    photoAlt: text,
    byline: text.optional(),
    intro: z.array(blockSchema).min(1),
    sections: z
      .array(z.object({ heading: text, blocks: z.array(blockSchema).min(1) }).strict())
      .min(1),
    sources: z
      .array(z.object({ label: text, url: z.string().url() }).strict())
      .min(1)
      .optional(),
  })
  .strict()

export type IssueMeta = z.infer<typeof issueMetaSchema>
export type IssueContent = z.infer<typeof issueContentSchema>
export type IssueBlock = z.infer<typeof blockSchema>
