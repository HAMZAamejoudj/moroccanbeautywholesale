import { siteConfig } from "@/lib/siteConfig";
import { DEFAULT_OG_IMAGE_PATH } from "@/lib/siteUrl";
import type { Entry } from "@/lib/content";

type Crumb = { name: string; url: string };

/**
 * JSON-LD for markdown collection pages. Everything here mirrors visible content:
 * - benefits guides  -> Article
 * - product pages    -> Product (no Offer/price/rating: none are published on the page)
 * - audience pages   -> WebPage (about the business offer)
 * plus BreadcrumbList and FAQPage (questions and answers identical to the on-page accordion).
 */
export function ContentJsonLd({ entry, url, crumbs }: { entry: Entry; url: string; crumbs: Crumb[] }) {
  const orgRef = { "@id": `${siteConfig.url}/#organization` };
  const org = {
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.name,
    url: siteConfig.url,
    logo: { "@type": "ImageObject", url: `${siteConfig.url}/images/logo-full.webp` },
  };
  const image = entry.image ? `${siteConfig.url}${entry.image}` : undefined;
  const graph: Record<string, unknown>[] = [];

  if (entry.collection === "benefits") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: entry.title,
      description: entry.metaDescription,
      // Articles require an image: fall back to the site photo when the guide has none yet
      image: [image ?? `${siteConfig.url}${DEFAULT_OG_IMAGE_PATH}`],
      datePublished: entry.date,
      dateModified: entry.updated ?? entry.date,
      inLanguage: entry.lang,
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: org,
      publisher: org,
      about: entry.inci ? { "@type": "Thing", name: entry.name, alternateName: entry.inci } : undefined,
    });
  } else if (entry.collection === "products") {
    graph.push({
      "@context": "https://schema.org",
      "@type": "Product",
      "@id": `${url}#product`,
      name: entry.name,
      description: entry.summary || entry.metaDescription,
      image: image ? [image] : undefined,
      // No brand/manufacturer: who makes each item (in-house vs partner cooperatives) is not yet confirmed.
      countryOfOrigin: { "@type": "Country", name: "Morocco" },
      url,
    });
  } else {
    graph.push({
      "@context": "https://schema.org",
      "@type": "WebPage",
      "@id": url,
      name: entry.title,
      description: entry.metaDescription,
      inLanguage: entry.lang,
      url,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      about: orgRef,
      dateModified: entry.updated ?? entry.date,
    });
  }

  graph.push({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })),
  });

  if (entry.faq.length) {
    graph.push({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      inLanguage: entry.lang,
      mainEntity: entry.faq.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answerText },
      })),
    });
  }

  return (
    <>
      {graph.map((g, i) => (
        <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(g) }} />
      ))}
    </>
  );
}
