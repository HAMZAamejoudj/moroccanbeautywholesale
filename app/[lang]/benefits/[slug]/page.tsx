import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content/ContentPage";
import { getEntry, getMetas, staticParams, type Locale } from "@/lib/content";
import { entryMetadata, pickMetas, pickPosts } from "@/lib/contentRoutes";
import { getPagesUi } from "@/lib/pagesUi";

export const dynamicParams = false;
export const generateStaticParams = () => staticParams("benefits");

type Props = { params: Promise<{ lang: Locale; slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return entryMetadata("benefits", lang, slug);
}

export default async function BenefitGuidePage({ params }: Props) {
  const { lang, slug } = await params;
  const entry = await getEntry("benefits", lang, slug);
  if (!entry) notFound();
  const ui = getPagesUi(lang);

  return (
    <ContentPage
      entry={entry}
      lang={lang}
      crumbs={[
        { label: ui.home, href: `/${lang}/` },
        { label: ui.benefits, href: `/${lang}/benefits/` },
        { label: entry.name },
      ]}
      relatedProducts={pickMetas("products", lang, entry.relatedProducts)}
      relatedGuides={getMetas("benefits", lang).filter((g) => g.slug !== slug)}
      relatedPosts={pickPosts(lang, entry.relatedPosts)}
    />
  );
}
