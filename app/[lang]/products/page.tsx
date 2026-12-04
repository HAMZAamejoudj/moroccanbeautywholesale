import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { CatalogBrowser } from "@/components/content/CatalogBrowser";
import { getMetas, type Locale } from "@/lib/content";
import { buildPageMetadata } from "@/lib/seo";
import { CATEGORY_ORDER, SOLUTION_SLUGS, getPagesUi } from "@/lib/pagesUi";
import { siteConfig } from "@/lib/siteConfig";

export const dynamicParams = false;
export const generateStaticParams = () => [{ lang: "en" }, { lang: "fr" }, { lang: "ar" }];

type Props = { params: Promise<{ lang: Locale }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  const ui = getPagesUi(lang);
  return buildPageMetadata({
    lang,
    segments: ["products"],
    title: ui.catalog.metaTitle,
    description: ui.catalog.metaDescription,
  });
}

/** "Argan Oil Benefits for Skin and Hair" stays; "Aker Fassi: What It Is…" → "Aker Fassi". */
const shortTitle = (t: string) => {
  const head = t.split(/\s*[:：]\s*/)[0];
  return head.length >= 4 ? head : t;
};

/** Wholesale catalog: compact hero → filters/search/sort → one unified grid → compact ordering info. */
export default async function CatalogPage({ params }: Props) {
  const { lang } = await params;
  const ui = getPagesUi(lang);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const products = getMetas("products", lang);
  const guides = getMetas("benefits", lang);
  const solutions = SOLUTION_SLUGS.filter((s) => getMetas("solutions", lang).some((m) => m.slug === s));
  const url = `${siteConfig.url}/${lang}/products/`;
  const countLabels = Array.from({ length: products.length + 1 }, (_, n) => ui.count(n));
  const wa = `${siteConfig.whatsapp}?text=${encodeURIComponent(ui.waPage(ui.catalog.title))}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      "@id": url,
      name: ui.catalog.title,
      description: ui.catalog.metaDescription,
      inLanguage: lang,
      url,
      isPartOf: { "@id": `${siteConfig.url}/#website` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: products.length,
        itemListElement: products.map((p, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${siteConfig.url}/${lang}/products/${p.slug}/`,
          name: p.name,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: ui.home, item: `${siteConfig.url}/${lang}/` },
        { "@type": "ListItem", position: 2, name: ui.products, item: url },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-white text-deep-brown">
      <Header />
      <main className="mx-auto max-w-[1280px] px-4 sm:px-8">
        {jsonLd.map((g, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(g) }} />
        ))}

        {/* Compact hero */}
        <header className="pb-8 pt-6 sm:pb-10">
          <Breadcrumbs lang={lang} items={[{ label: ui.home, href: `/${lang}/` }, { label: ui.products }]} />
          <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-brand-green">{ui.catalog.eyebrow}</p>
              <h1 className="mt-2 font-serif text-[30px] font-bold leading-[1.12] sm:text-[38px]">{ui.catalog.title}</h1>
              <p className="mt-3 text-[15px] leading-relaxed text-warm-secondary sm:text-base">{ui.catalog.intro}</p>
            </div>
            <div className="flex shrink-0 gap-2.5">
              <Link
                href={`/${lang}/contact/`}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-brand-green px-5 text-sm font-medium text-white transition-colors hover:bg-brand-green-hover"
              >
                {ui.priceList}
                <Arrow className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a
                href={wa}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={ui.whatsapp}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-[#E6DED2] bg-white px-4 text-sm font-medium transition-colors hover:border-brand-green/50"
              >
                <WhatsAppIcon className="h-5 w-5 text-brand-green" />
                <span className="hidden sm:inline">WhatsApp</span>
              </a>
            </div>
          </div>
        </header>

        {/* Filters + unified grid */}
        <CatalogBrowser
          lang={lang}
          products={products}
          order={CATEGORY_ORDER}
          countLabels={countLabels}
          labels={{
            search: ui.search,
            all: ui.all,
            noResults: ui.noResults,
            clearFilters: ui.clearFilters,
            filterLabel: ui.filterLabel,
            viewProduct: ui.viewProduct,
            photoSoon: ui.photoSoon,
            sortLabel: ui.sortLabel,
            sortFeatured: ui.sortFeatured,
            sortAZ: ui.sortAZ,
            sortZA: ui.sortZA,
            categories: ui.categories,
          }}
        />

        {/* Compact ordering information */}
        <section aria-labelledby="how-ordering" className="mt-16 grid gap-10 border-t border-[#EFE9E0] py-12 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:gap-14">
          <div>
            <h2 id="how-ordering" className="font-serif text-[24px] font-bold">
              {ui.catalog.howTitle}
            </h2>
            <ol className="mt-5 grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {ui.catalog.how.map((s, i) => (
                <li key={i} className="flex gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#F3EEE6] text-[13px] font-semibold tabular-nums text-brand-green">
                    {i + 1}
                  </span>
                  <div>
                    <p className="text-[15px] font-semibold">{s.t}</p>
                    <p className="mt-0.5 text-sm leading-relaxed text-warm-secondary">{s.d}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {solutions.length > 0 && (
            <div>
              <h2 className="font-serif text-[24px] font-bold">{ui.catalog.byAudience}</h2>
              <ul className="mt-5 divide-y divide-[#EFE9E0] border-y border-[#EFE9E0]">
                {solutions.map((s) => (
                  <li key={s}>
                    <Link href={`/${lang}/${s}/`} className="group flex items-center justify-between py-3.5 text-[15px] font-medium transition-colors hover:text-brand-green">
                      {ui.solutions[s]}
                      <Arrow className="h-4 w-4 text-brand-green transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {guides.length > 0 && (
          <section aria-labelledby="ingredient-guides" className="border-t border-[#EFE9E0] py-12">
            <div className="max-w-2xl">
              <h2 id="ingredient-guides" className="font-serif text-[24px] font-bold">
                {ui.catalog.guidesTitle}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-warm-secondary">{ui.catalog.guidesIntro}</p>
            </div>
            <ul className="mt-5 flex flex-wrap gap-2">
              {guides.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/${lang}/benefits/${g.slug}/`}
                    className="inline-flex rounded-full border border-[#E6DED2] bg-white px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:border-brand-green/50 hover:text-brand-green sm:text-sm"
                  >
                    {shortTitle(g.title)}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
