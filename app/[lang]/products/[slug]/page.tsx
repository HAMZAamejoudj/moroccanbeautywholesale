import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content/ContentPage";
import { getEntry, staticParams, type Locale } from "@/lib/content";
import { entryMetadata, pickMetas, pickPosts } from "@/lib/contentRoutes";
import { getPagesUi } from "@/lib/pagesUi";

export const dynamicParams = false;
export const generateStaticParams = () => staticParams("products");

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return entryMetadata("products", lang, slug);
}

export default async function ProductPage({ params }: Props) {
  const { lang, slug } = await params;
  const entry = await getEntry("products", lang, slug);
  if (!entry) notFound();
  const ui = getPagesUi(lang);

  return (
    <ContentPage
      entry={{ ...entry, eyebrow: entry.eyebrow || ui.categories[entry.category] || "" }}
      lang={lang}
      crumbs={[
        { label: ui.home, href: `/${lang}/` },
        { label: ui.products, href: `/${lang}/products/` },
        { label: entry.name },
      ]}
      relatedProducts={pickMetas("products", lang, entry.relatedProducts.filter((s) => s !== slug))}
      relatedGuides={entry.benefitsSlug ? pickMetas("benefits", lang, [entry.benefitsSlug]) : []}
      relatedPosts={pickPosts(lang, entry.relatedPosts)}
    />
  );
}
