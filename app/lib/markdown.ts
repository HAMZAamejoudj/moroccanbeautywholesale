import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import { visit } from "unist-util-visit";

export type Locale = "en" | "fr" | "ar";

/**
 * Internal links are written locale-less in Markdown ("/products/argan-oil/", "/blog/slug").
 * This prefixes them with the current locale and enforces a trailing slash.
 * Already-localized links, anchors, files and external URLs are left untouched.
 * External links open in a new tab with rel="noopener noreferrer".
 */
function rehypeLinks(lang: Locale) {
  return () => (tree: any) => {
    visit(tree, "element", (node: any) => {
      // A paragraph made entirely of italic text is an editorial note
      if (node.tagName === "p" && node.children?.length === 1 && node.children[0].tagName === "em") {
        node.properties = { ...node.properties, className: ["blog-note"] };
        return;
      }
      if (node.tagName !== "a") return;
      const href = node.properties?.href;
      if (typeof href !== "string") return;
      if (/^https?:\/\//i.test(href)) {
        if (!href.includes("moroccanbeautywholesale.com")) {
          node.properties.target = "_blank";
          node.properties.rel = ["noopener", "noreferrer"];
        }
        return;
      }
      if (!href.startsWith("/") || href.startsWith("//")) return;
      if (/^\/(en|fr|ar)(\/|$)/.test(href)) return;
      const [pathPart, hash = ""] = href.split("#");
      if (/\.[a-z0-9]{2,5}$/i.test(pathPart)) return;
      const clean = pathPart.replace(/\/+$/, "");
      node.properties.href = `/${lang}${clean}/${hash ? `#${hash}` : ""}`;
    });
  };
}

export async function renderMarkdown(markdown: string, lang: Locale): Promise<string> {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSlug)
    .use(rehypeLinks(lang))
    .use(rehypeStringify)
    .process(markdown);
  // Wrap tables so they scroll horizontally on small screens
  return String(file)
    .replace(/<table>/g, '<div class="table-scroll"><table>')
    .replace(/<\/table>/g, "</table></div>");
}

export const stripMd = (s: string) =>
  s
    .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
    .replace(/[*_`]/g, "")
    .replace(/\s+/g, " ")
    .trim();

export interface FaqItem {
  question: string;
  answerHtml: string;
  answerText: string;
}

/** Splits a document into body | "## FAQ" section | "---" closing CTA paragraph and renders each part. */
export async function renderDocument(content: string, lang: Locale) {
  const normalized = content.replace(/\r\n/g, "\n").trim();
  const ctaIdx = normalized.lastIndexOf("\n---");
  const withoutCta = ctaIdx >= 0 ? normalized.slice(0, ctaIdx).trim() : normalized;
  const ctaMd = ctaIdx >= 0 ? normalized.slice(ctaIdx + 4).trim() : "";

  const faqMatch = withoutCta.match(/^## FAQ\s*$/m);
  const bodyMd = faqMatch ? withoutCta.slice(0, faqMatch.index).trim() : withoutCta;
  const faqMd = faqMatch ? withoutCta.slice(faqMatch.index! + faqMatch[0].length).trim() : "";

  const faq: FaqItem[] = [];
  const parts = faqMd ? faqMd.split(/^### /m).map((s) => s.trim()).filter(Boolean) : [];
  for (const part of parts) {
    const nl = part.indexOf("\n");
    const answerMd = part.slice(nl + 1).trim();
    faq.push({
      question: part.slice(0, nl).trim(),
      answerHtml: await renderMarkdown(answerMd, lang),
      answerText: stripMd(answerMd),
    });
  }

  const bodyHtml = await renderMarkdown(bodyMd, lang);
  const toc = [...bodyHtml.matchAll(/<h2 id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => ({
    id: m[1],
    text: m[2].replace(/<[^>]+>/g, ""),
  }));

  return {
    bodyHtml,
    toc,
    faq,
    ctaHtml: ctaMd ? await renderMarkdown(ctaMd, lang) : "",
    ctaText: stripMd(ctaMd),
  };
}
