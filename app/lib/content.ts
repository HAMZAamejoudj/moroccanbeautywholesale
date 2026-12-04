import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { renderDocument, type FaqItem, type Locale } from "./markdown";

export type { Locale, FaqItem };
export const LOCALES: Locale[] = ["en", "fr", "ar"];

/**
 * Markdown collections (benefits guides, product pages, audience landing pages).
 * Files live in content/<collection>/<lang>/<slug>.md. A page is only generated for a
 * language when that translation exists and is not a draft — there is no English fallback,
 * so every URL is a real, fully localized page with self-referencing canonical and reciprocal hreflang.
 */
export type Collection = "benefits" | "products" | "solutions";

const ROOT = path.join(process.cwd(), "content");

export interface Reference {
  title: string;
  publisher?: string;
  url: string;
}
export interface LabelValue {
  label: string;
  value: string;
}

export interface EntryMeta {
  collection: Collection;
  slug: string;
  lang: Locale;
  title: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  summary: string;
  eyebrow: string;
  image: string;
  imageAlt: string;
  date: string;
  updated?: string;
  draft: boolean;
  // benefits
  inci: string;
  origin: string;
  quickFacts: LabelValue[];
  references: Reference[];
  // products
  category: string;
  audiences: string[];
  specs: LabelValue[];
  benefitsSlug: string;
  // shared relations
  relatedProducts: string[];
  relatedPosts: string[];
  products: string[];
}

export interface Entry extends EntryMeta {
  bodyHtml: string;
  toc: { id: string; text: string }[];
  faq: FaqItem[];
  ctaHtml: string;
  ctaText: string;
}

const str = (v: unknown) => (v == null ? "" : String(v));
const arr = <T = string>(v: unknown): T[] => (Array.isArray(v) ? (v as T[]) : []);

function readRaw(collection: Collection, lang: Locale, slug: string) {
  const file = path.join(ROOT, collection, lang, `${slug}.md`);
  if (!fs.existsSync(file)) return null;
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  const meta: EntryMeta = {
    collection,
    slug: str(data.slug) || slug,
    lang,
    title: str(data.title),
    name: str(data.name) || str(data.title),
    metaTitle: str(data.metaTitle) || str(data.title),
    metaDescription: str(data.metaDescription) || str(data.summary),
    primaryKeyword: str(data.primaryKeyword),
    secondaryKeywords: arr(data.secondaryKeywords),
    summary: str(data.summary),
    eyebrow: str(data.eyebrow),
    image: str(data.image),
    imageAlt: str(data.imageAlt) || str(data.title),
    date: str(data.date),
    updated: data.updated ? str(data.updated) : undefined,
    draft: data.draft === true,
    inci: str(data.inci),
    origin: str(data.origin),
    quickFacts: arr<LabelValue>(data.quickFacts),
    references: arr<Reference>(data.references),
    category: str(data.category),
    audiences: arr(data.audiences),
    specs: arr<LabelValue>(data.specs),
    benefitsSlug: str(data.benefitsSlug),
    relatedProducts: arr(data.relatedProducts),
    relatedPosts: arr(data.relatedPosts),
    products: arr(data.products),
  };
  return { meta, content };
}

/** Slugs of a collection (English directory is the source of truth for what exists). */
export function getSlugs(collection: Collection): string[] {
  const dir = path.join(ROOT, collection, "en");
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md"))
    .map((f) => f.replace(/\.md$/, ""))
    .sort();
}

/** Languages in which this entry is published. */
export function availableLocales(collection: Collection, slug: string): Locale[] {
  return LOCALES.filter((l) => {
    const r = readRaw(collection, l, slug);
    return r && !r.meta.draft;
  });
}

export function staticParams(collection: Collection) {
  return getSlugs(collection).flatMap((slug) => availableLocales(collection, slug).map((lang) => ({ lang, slug })));
}

export function getMeta(collection: Collection, lang: Locale, slug: string): EntryMeta | null {
  const r = readRaw(collection, lang, slug);
  return r && !r.meta.draft ? r.meta : null;
}

export function getMetas(collection: Collection, lang: Locale): EntryMeta[] {
  return getSlugs(collection)
    .map((s) => getMeta(collection, lang, s))
    .filter((m): m is EntryMeta => !!m);
}

export async function getEntry(collection: Collection, lang: Locale, slug: string): Promise<Entry | null> {
  const r = readRaw(collection, lang, slug);
  if (!r || r.meta.draft) return null;
  const doc = await renderDocument(r.content, lang);
  return { ...r.meta, ...doc };
}
