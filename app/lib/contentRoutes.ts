import type { Metadata } from "next";
import { buildPageMetadata, type SeoLocale } from "@/lib/seo";
import { availableLocales, getMeta, type Collection, type EntryMeta, type Locale } from "@/lib/content";
import { getPostMetas, isTranslated, type PostMeta } from "@/lib/blog";

/** Path segments (after the locale) for a collection entry. Audience pages live at the site root. */
export const segmentsFor = (collection: Collection, slug: string) =>
  collection === "solutions" ? [slug] : [collection, slug];

export function entryMetadata(collection: Collection, lang: Locale, slug: string): Metadata {
  const meta = getMeta(collection, lang, slug);
  if (!meta) return {};
  return buildPageMetadata({
    lang: lang as SeoLocale,
    segments: segmentsFor(collection, slug),
    title: meta.metaTitle,
    description: meta.metaDescription,
    availableLocales: availableLocales(collection, slug) as SeoLocale[],
    ogType: collection === "benefits" ? "article" : "website",
  });
}

export function pickMetas(collection: Collection, lang: Locale, slugs: string[]): EntryMeta[] {
  return slugs.map((s) => getMeta(collection, lang, s)).filter((m): m is EntryMeta => !!m);
}

/**
 * Articles whose titles/excerpts name COA, SDS or certificates. That wording is allowed on blog pages only
 * (to explain what the documents are); as cards on product or audience pages it could read as a claim,
 * so these posts are linked from the body text there instead of being shown as related cards.
 */
const DOCUMENT_POSTS = new Set(["importing-moroccan-cosmetics", "cosmetic-product-documents-explained"]);

/** Related blog posts, only those actually written in this language (no English fallback cards on FR/AR pages). */
export function pickPosts(lang: Locale, slugs: string[]): PostMeta[] {
  const all = getPostMetas(lang);
  return slugs
    .filter((s) => !DOCUMENT_POSTS.has(s))
    .map((s) => all.find((p) => p.slug === s))
    .filter((p): p is PostMeta => !!p && isTranslated(lang, p.slug));
}
