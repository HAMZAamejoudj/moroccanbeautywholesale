import { notFound } from "next/navigation";
import { ContentPage } from "@/components/content/ContentPage";
import { availableLocales, getEntry, type Locale } from "@/lib/content";
import { entryMetadata, pickMetas, pickPosts } from "@/lib/contentRoutes";
import { getPagesUi, type SolutionSlug } from "@/lib/pagesUi";

/** Shared implementation for the audience landing pages (/[lang]/<slug>/). */
export function solutionRoute(slug: SolutionSlug) {
  type Props = { params: Promise<{ lang: Locale }> };

  return {
    generateStaticParams: () => availableLocales("solutions", slug).map((lang) => ({ lang })),
    generateMetadata: async ({ params }: Props) => entryMetadata("solutions", (await params).lang, slug),
    Page: async function SolutionPage({ params }: Props) {
      const { lang } = await params;
      const entry = await getEntry("solutions", lang, slug);
      if (!entry) notFound();
      const ui = getPagesUi(lang);
      return (
        <ContentPage
          entry={entry}
          lang={lang}
          crumbs={[{ label: ui.home, href: `/${lang}/` }, { label: ui.solutions[slug] ?? entry.name }]}
          relatedProducts={pickMetas("products", lang, entry.products)}
          productsTitle={ui.productsForYou}
          relatedPosts={pickPosts(lang, entry.relatedPosts)}
        />
      );
    },
  };
}
