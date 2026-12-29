import fs from "node:fs"
import path from "node:path"
import type { MetadataRoute } from "next"
import { locales, type Locale } from "@/lib/i18n-config"
import { absoluteUrl, hubPath, issuePath } from "./config"
import { issueContentSchema, issueMetaSchema, slugPattern, type IssueContent, type IssueMeta } from "./schema"

// The only module that reads Dispatch content. Pages call these functions and never touch files,
// so moving to a content system later only means rewriting this file.

const CONTENT_DIR = path.join(process.cwd(), "content", "dispatch")
const translationLocales = locales.filter((l) => l !== "en")

export interface Issue {
  slug: string
  meta: IssueMeta
  translations: Partial<Record<Locale, IssueContent>> & { en: IssueContent }
}

export interface LocalizedIssue {
  slug: string
  meta: IssueMeta
  content: IssueContent
  /** The language the content is written in. Differs from the page locale until a translation exists. */
  contentLocale: Locale
}

export class DispatchContentError extends Error {
  constructor(problems: string[]) {
    super(
      `Dispatch content has ${problems.length} problem${problems.length === 1 ? "" : "s"}:\n` +
        problems.map((p) => `  - ${p}`).join("\n"),
    )
    this.name = "DispatchContentError"
  }
}

/** Drafts appear on previews and local development, never on the live site. */
export function isLiveSite(): boolean {
  return process.env.VERCEL_ENV === "production"
}

function readJson(file: string, problems: string[]): unknown {
  const rel = path.relative(process.cwd(), file)
  if (!fs.existsSync(file)) {
    problems.push(`${rel} is missing`)
    return undefined
  }
  try {
    return JSON.parse(fs.readFileSync(file, "utf8"))
  } catch (error) {
    problems.push(`${rel} is not valid JSON: ${(error as Error).message}`)
    return undefined
  }
}

function zodProblems(rel: string, issues: { path: (string | number)[]; message: string }[]): string[] {
  return issues.map((i) => `${rel}: ${i.path.length ? i.path.join(".") : "(file)"} ${i.message}`)
}

function readIssueFolder(slug: string, problems: string[]): Issue | null {
  const dir = path.join(CONTENT_DIR, slug)
  const relDir = `content/dispatch/${slug}`
  if (!slugPattern.test(slug)) {
    problems.push(`${relDir}: folder names must be lowercase words joined by hyphens`)
    return null
  }

  const rawMeta = readJson(path.join(dir, "meta.json"), problems)
  const meta = rawMeta === undefined ? null : issueMetaSchema.safeParse(rawMeta)
  if (meta && !meta.success) problems.push(...zodProblems(`${relDir}/meta.json`, meta.error.issues))

  const translations: Partial<Record<Locale, IssueContent>> = {}
  for (const file of fs.readdirSync(dir)) {
    if (file === "meta.json") continue
    const locale = file.replace(/\.json$/, "") as Locale
    if (!file.endsWith(".json") || !(locales as readonly string[]).includes(locale)) {
      problems.push(`${relDir}/${file}: unexpected file. Use meta.json, en.json, or <language>.json for ${translationLocales.join(", ")}`)
      continue
    }
    const raw = readJson(path.join(dir, file), problems)
    if (raw === undefined) continue
    const parsed = issueContentSchema.safeParse(raw)
    if (parsed.success) translations[locale] = parsed.data
    else problems.push(...zodProblems(`${relDir}/${file}`, parsed.error.issues))
  }
  if (!translations.en && fs.existsSync(path.join(dir, "en.json")) === false) {
    problems.push(`${relDir}/en.json is missing`)
  }

  if (!meta?.success || !translations.en) return null
  return { slug, meta: meta.data, translations: translations as Issue["translations"] }
}

function readAllIssues(): { issues: Issue[]; problems: string[] } {
  const problems: string[] = []
  if (!fs.existsSync(CONTENT_DIR)) return { issues: [], problems: ["content/dispatch folder is missing"] }
  const issues = fs
    .readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => readIssueFolder(entry.name, problems))
    .filter((issue): issue is Issue => issue !== null)
    .sort((a, b) => b.meta.date.localeCompare(a.meta.date) || a.slug.localeCompare(b.slug))
  return { issues, problems }
}

let cache: Issue[] | null = null

function allIssues(): Issue[] {
  if (cache && process.env.NODE_ENV === "production") return cache
  const { issues, problems } = readAllIssues()
  if (problems.length) throw new DispatchContentError(problems)
  cache = issues
  return issues
}

function localize(issue: Issue, locale: Locale): LocalizedIssue {
  const translated = issue.translations[locale]
  return {
    slug: issue.slug,
    meta: issue.meta,
    content: translated ?? issue.translations.en,
    contentLocale: translated ? locale : "en",
  }
}

function visibleIssues(): Issue[] {
  const live = isLiveSite()
  return allIssues().filter((issue) => !(live && issue.meta.draft))
}

/** Every issue visitors can see, newest first. */
export function getIssues(locale: Locale): LocalizedIssue[] {
  return visibleIssues().map((issue) => localize(issue, locale))
}

export function getIssue(slug: string, locale: Locale): LocalizedIssue | null {
  const issue = visibleIssues().find((i) => i.slug === slug)
  return issue ? localize(issue, locale) : null
}

/** The newest visible issue, and every other visible issue. */
export function getHubIssues(locale: Locale): { latest: LocalizedIssue | null; past: LocalizedIssue[] } {
  const [latest = null, ...past] = getIssues(locale)
  return { latest, past }
}

/**
 * The issue's three related issues. A hidden draft is replaced by the next newest issue on the same
 * topic, or the newest issue overall if that topic has none left.
 */
export function getRelatedIssues(slug: string, locale: Locale): LocalizedIssue[] {
  const visible = visibleIssues()
  const self = visible.find((i) => i.slug === slug)
  if (!self) return []
  const chosen: Issue[] = []
  const taken = (i: Issue) => i.slug === slug || chosen.some((c) => c.slug === i.slug)
  for (const relatedSlug of self.meta.related) {
    const match = visible.find((i) => i.slug === relatedSlug && !taken(i))
    const replacement =
      match ??
      visible.find((i) => i.meta.topic === self.meta.topic && !taken(i) && !self.meta.related.includes(i.slug)) ??
      visible.find((i) => !taken(i) && !self.meta.related.includes(i.slug))
    if (replacement) chosen.push(replacement)
  }
  return chosen.map((issue) => localize(issue, locale))
}

/**
 * The English hub and every published English issue, for app/sitemap.ts. Drafts are always left
 * out, even on previews where they can be viewed. Other languages show the English article with
 * a canonical link to the English page, so they're added once issues are translated.
 */
export function getDispatchSitemapEntries(): MetadataRoute.Sitemap {
  const published = allIssues().filter((issue) => !issue.meta.draft)
  if (published.length === 0) return []
  const lastModified = (issue: Issue) => `${issue.meta.date}-01`
  return [
    { url: absoluteUrl(hubPath("en")), lastModified: lastModified(published[0]) },
    ...published.map((issue) => ({ url: absoluteUrl(issuePath("en", issue.slug)), lastModified: lastModified(issue) })),
  ]
}

// ---------------------------------------------------------------------------------------------
// Build checks. validateDispatchContent() runs during `next build` and fails it with a message
// naming the folder and field. It also runs in development so mistakes show up straight away.

const PLACEHOLDER_PATTERNS: { pattern: RegExp; label: string }[] = [
  // Square brackets that are not a [label](link)
  { pattern: /\[[^\]]*\](?!\()/, label: "a bracketed note" },
  { pattern: /\bgo here\b/i, label: '"go here"' },
  { pattern: /\badd link\b/i, label: '"add link"' },
  { pattern: /\b(?:TODO|TBD|TK|lorem ipsum)\b/, label: "a placeholder word" },
]

function collectStrings(value: unknown, at: string, out: { at: string; text: string }[]) {
  if (typeof value === "string") out.push({ at, text: value })
  else if (Array.isArray(value)) value.forEach((v, i) => collectStrings(v, `${at}.${i}`, out))
  else if (value && typeof value === "object")
    for (const [k, v] of Object.entries(value)) collectStrings(v, at ? `${at}.${k}` : k, out)
}

function placeholders(keys: string[]): string {
  return keys
    .flatMap((k) => k.match(/\{\w+\}/g) ?? [])
    .sort()
    .join(",")
}

function checkMessageFiles(problems: string[]) {
  const dir = path.join(process.cwd(), "messages", "dispatch")
  const files: Record<string, Record<string, string>> = {}
  for (const locale of translationLocales) {
    const raw = readJson(path.join(dir, `${locale}.json`), problems)
    if (raw && typeof raw === "object") files[locale] = raw as Record<string, string>
  }
  const reference = files[translationLocales[0]]
  if (!reference) return
  const referenceKeys = Object.keys(reference).sort()
  for (const [locale, messages] of Object.entries(files)) {
    const keys = Object.keys(messages).sort()
    const missing = referenceKeys.filter((k) => !keys.includes(k))
    const extra = keys.filter((k) => !referenceKeys.includes(k))
    if (missing.length || extra.length) {
      problems.push(
        `messages/dispatch/${locale}.json has different keys from messages/dispatch/${translationLocales[0]}.json.` +
          (missing.length ? ` Missing: ${missing.map((k) => JSON.stringify(k)).join(", ")}.` : "") +
          (extra.length ? ` Extra: ${extra.map((k) => JSON.stringify(k)).join(", ")}.` : ""),
      )
    }
    const base = readJson(path.join(process.cwd(), "messages", `${locale}.json`), problems) as Record<string, string>
    for (const [key, value] of Object.entries(messages)) {
      if (typeof value !== "string" || !value.trim()) {
        problems.push(`messages/dispatch/${locale}.json: ${JSON.stringify(key)} has no translation`)
        continue
      }
      if (placeholders([key]) !== placeholders([value])) {
        problems.push(`messages/dispatch/${locale}.json: ${JSON.stringify(key)} must keep the same {placeholders}`)
      }
      if (base && key in base) {
        problems.push(
          `messages/dispatch/${locale}.json: ${JSON.stringify(key)} is already translated in messages/${locale}.json. Remove it here.`,
        )
      }
    }
  }
}

export function validateDispatchContent(): void {
  const { issues, problems } = readAllIssues()
  // Every folder counts, so one broken meta.json doesn't also flag the issues that link to it.
  const slugs = new Set(
    fs.existsSync(CONTENT_DIR)
      ? fs.readdirSync(CONTENT_DIR, { withFileTypes: true }).filter((e) => e.isDirectory()).map((e) => e.name)
      : [],
  )
  const imageDir = path.join(process.cwd(), "public", "images", "dispatch")

  for (const issue of issues) {
    const rel = `content/dispatch/${issue.slug}`
    const { meta } = issue
    for (const [field, file] of [
      ["photo", meta.photo],
      ["shareImage", meta.shareImage],
    ] as const) {
      if (file && !fs.existsSync(path.join(imageDir, file))) {
        problems.push(`${rel}/meta.json: ${field} "${file}" is not in public/images/dispatch`)
      }
    }
    const seen = new Set<string>()
    for (const related of meta.related) {
      if (related === issue.slug) problems.push(`${rel}/meta.json: related lists the issue itself`)
      else if (!slugs.has(related)) problems.push(`${rel}/meta.json: related issue "${related}" does not exist`)
      if (seen.has(related)) problems.push(`${rel}/meta.json: related lists "${related}" twice`)
      seen.add(related)
    }

    for (const [locale, content] of Object.entries(issue.translations)) {
      const strings: { at: string; text: string }[] = []
      collectStrings(content, "", strings)
      for (const { at, text } of strings) {
        for (const match of text.matchAll(/\]\(dispatch:([^)]+)\)/g)) {
          if (match[1] !== "hub" && !slugs.has(match[1])) {
            problems.push(`${rel}/${locale}.json: ${at} links to issue "${match[1]}", which does not exist`)
          }
        }
        if (meta.draft) continue
        for (const { pattern, label } of PLACEHOLDER_PATTERNS) {
          if (pattern.test(text)) {
            problems.push(`${rel}/${locale}.json: ${at} contains ${label}. Finish it, or set "draft": true in meta.json`)
          }
        }
      }
      if (!meta.draft) {
        const blocks = [...content.intro, ...content.sections.flatMap((s) => s.blocks)]
        if (blocks.some((b) => b.type === "placeholder")) {
          problems.push(`${rel}/${locale}.json: has a placeholder box. Replace it, or set "draft": true in meta.json`)
        }
      }
    }
  }

  checkMessageFiles(problems)
  if (problems.length) throw new DispatchContentError(problems)
}
