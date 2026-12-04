import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Breadcrumbs } from "@/components/blog/Breadcrumbs";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { FaqAccordion } from "@/components/blog/FaqAccordion";
import { PostCard } from "@/components/blog/PostCard";
import { WhatsAppIcon } from "@/components/WhatsAppIcon";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { ContentJsonLd } from "@/components/content/ContentJsonLd";
import { EntryCard, LinkCard } from "@/components/content/Cards";
import { siteConfig } from "@/lib/siteConfig";
import { getPagesUi } from "@/lib/pagesUi";
import { formatDate } from "@/lib/blogUi";
import type { Entry, EntryMeta } from "@/lib/content";
import type { PostMeta } from "@/lib/blog";

type Crumb = { label: string; href?: string };

export function ContentPage({
  entry,
  lang,
  crumbs,
  relatedProducts = [],
  relatedGuides = [],
  relatedPosts = [],
  productsTitle,
}: {
  entry: Entry;
  lang: string;
  crumbs: Crumb[];
  relatedProducts?: EntryMeta[];
  relatedGuides?: EntryMeta[];
  relatedPosts?: PostMeta[];
  productsTitle?: string;
}) {
  const ui = getPagesUi(lang);
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;
  const pageUrl = `${siteConfig.url}/${lang}/${entry.collection === "solutions" ? "" : entry.collection + "/"}${entry.slug}/`;
  const waText = entry.collection === "products" ? ui.waProduct(entry.name) : ui.waPage(entry.title);
  const wa = `${siteConfig.whatsapp}?text=${encodeURIComponent(waText)}`;
  const facts = entry.collection === "products" ? entry.specs : entry.quickFacts;
  const factsTitle = entry.collection === "products" ? ui.specs : ui.quickFacts;
  const tocItems = [
    ...entry.toc,
    ...(entry.faq.length ? [{ id: "faq", text: ui.faq }] : []),
    ...(entry.references.length ? [{ id: "references", text: ui.references }] : []),
  ];

  const factRows = [
    ...(entry.origin ? [{ label: ui.origin, value: entry.origin }] : []),
    ...(entry.inci && entry.collection === "benefits" ? [{ label: ui.inci, value: entry.inci }] : []),
    ...facts,
  ];

  return (
    <div className="min-h-screen bg-white text-deep-brown">
      <Header />
      <main>
        <ContentJsonLd
          entry={entry}
          url={pageUrl}
          crumbs={crumbs.map((c) => ({ name: c.label, url: c.href ? `${siteConfig.url}${c.href}` : pageUrl }))}
        />

        {/* Hero */}
        <header className="border-b border-hairline bg-sand-light/60">
          <div className="mx-auto grid max-w-[1180px] gap-8 px-4 pb-10 pt-8 sm:px-8 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center lg:gap-12 lg:pb-14">
            <div className="min-w-0">
              <Breadcrumbs lang={lang} items={crumbs} />
              {entry.eyebrow && (
                <span className="mt-7 inline-block rounded-full bg-sand px-3 py-1 text-[11px] font-semibold uppercase tracking-wider text-brand-green">
                  {entry.eyebrow}
                </span>
              )}
              <h1 className="mt-4 font-serif text-[32px] font-bold leading-[1.15] text-deep-brown sm:text-4xl lg:text-[44px]">
                {entry.title}
              </h1>
              {entry.summary && (
                <div className="mt-6 rounded-2xl border border-brand-green/15 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-brand-green">{ui.inShort}</p>
                  <p className="mt-2 text-[17px] leading-relaxed text-deep-brown">{entry.summary}</p>
                </div>
              )}
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/${lang}/contact/`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-7 text-[15px] font-medium text-white shadow-md transition-all hover:bg-brand-green-hover hover:shadow-lg"
                >
                  {ui.priceList}
                  <Arrow className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={wa}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-[#3A2A22]/20 bg-white px-7 text-[15px] font-medium text-deep-brown transition-all hover:border-[#3A2A22] hover:shadow-md"
                >
                  <WhatsAppIcon className="h-5 w-5 text-brand-green" />
                  {ui.whatsapp}
                </a>
              </div>
              {(entry.updated || entry.date) && (
                <p className="mt-5 text-sm text-warm-secondary">
                  {ui.updated} <time dateTime={entry.updated ?? entry.date}>{formatDate(entry.updated ?? entry.date, lang)}</time>
                </p>
              )}
            </div>
            {entry.image ? (
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-sand shadow-sm lg:aspect-square">
                <Image src={entry.image} alt={entry.imageAlt} width={840} height={840} priority sizes="(min-width: 1024px) 420px, 100vw" className="absolute inset-0 h-full w-full object-cover" />
              </div>
            ) : (
              <div
                className="relative hidden aspect-square items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-sand-light to-sand shadow-sm lg:flex"
                aria-hidden="true"
              >
                <span className="font-serif text-8xl font-bold text-brand-green/25">{entry.name.charAt(0)}</span>
                <span className="absolute bottom-4 start-4 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-warm-secondary">{ui.photoSoon}</span>
              </div>
            )}
          </div>
        </header>

        {/* Body */}
        <div className="mx-auto max-w-[1180px] px-4 py-12 sm:px-8 lg:grid lg:grid-cols-[minmax(0,70ch)_280px] lg:justify-between lg:gap-12">
          <article id="article-content" className="min-w-0">
            <TableOfContents variant="mobile" items={tocItems} title={ui.onThisPage} />

            {factRows.length > 0 && (
              <section aria-label={factsTitle} className="mb-10 overflow-hidden rounded-2xl border border-hairline">
                <h2 className="bg-sand-light px-5 py-3 font-serif text-[20px] font-bold text-deep-brown">{factsTitle}</h2>
                <dl className="divide-y divide-hairline">
                  {factRows.map((r, i) => (
                    <div key={i} className="grid gap-1 px-5 py-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-4">
                      <dt className="text-sm font-semibold text-warm-secondary">{r.label}</dt>
                      <dd className="text-[15px] text-deep-brown">{r.value}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            <div className="blog-prose" dangerouslySetInnerHTML={{ __html: entry.bodyHtml }} />

            {entry.faq.length > 0 && (
              <section className="mt-14">
                <h2 id="faq" className="mb-5 scroll-mt-32 font-serif text-[28px] font-bold leading-tight text-deep-brown">
                  {ui.faq}
                </h2>
                <FaqAccordion items={entry.faq} />
              </section>
            )}

            {entry.references.length > 0 && (
              <section className="mt-14">
                <h2 id="references" className="scroll-mt-32 font-serif text-[24px] font-bold text-deep-brown">
                  {ui.references}
                </h2>
                <p className="mt-2 text-sm text-warm-secondary">{ui.referencesNote}</p>
                <ol className="mt-4 list-decimal space-y-2 ps-5 text-[15px] leading-relaxed text-deep-brown">
                  {entry.references.map((r, i) => (
                    <li key={i}>
                      <a href={r.url} target="_blank" rel="noopener noreferrer" className="underline decoration-brand-green/40 underline-offset-2 hover:text-brand-green">
                        {r.title}
                      </a>
                      {r.publisher && <span className="text-warm-secondary"> — {r.publisher}</span>}
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {entry.ctaHtml && (
              <aside className="mt-12 rounded-2xl border border-hairline bg-sand-light p-6 shadow-sm sm:p-8">
                <div className="blog-cta" dangerouslySetInnerHTML={{ __html: entry.ctaHtml }} />
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href={`/${lang}/contact/`}
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-brand-green px-7 text-[15px] font-medium text-white shadow-md transition-all hover:bg-brand-green-hover"
                  >
                    {ui.priceList}
                    <Arrow className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <a
                    href={wa}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2.5 rounded-xl border border-[#3A2A22]/20 bg-white px-7 text-[15px] font-medium text-deep-brown transition-all hover:border-[#3A2A22]"
                  >
                    <WhatsAppIcon className="h-5 w-5 text-brand-green" />
                    {ui.whatsapp}
                  </a>
                </div>
              </aside>
            )}
          </article>

          {/* One sticky sidebar: TOC and related guides scroll together and never overlap */}
          <aside className="mt-12 space-y-8 lg:sticky lg:top-32 lg:mt-0 lg:max-h-[calc(100vh-9rem)] lg:self-start lg:overflow-y-auto lg:pb-4">
            <TableOfContents variant="desktop" items={tocItems} title={ui.onThisPage} sticky={false} />
            {relatedGuides.length > 0 && (
              <div>
                <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-warm-secondary">{ui.relatedGuides}</p>
                <div className="space-y-2">
                  {relatedGuides.map((g) => (
                    <LinkCard key={g.slug} lang={lang} href={`/${lang}/benefits/${g.slug}/`} title={g.title} />
                  ))}
                </div>
              </div>
            )}
          </aside>
        </div>

        {relatedProducts.length > 0 && (
          <section className="border-t border-hairline bg-sand-light py-14 lg:py-16">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
              <h2 className="font-serif text-[28px] font-bold text-deep-brown">{productsTitle ?? ui.relatedProducts}</h2>
              <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedProducts.map((p) => (
                  <EntryCard
                    key={p.slug}
                    entry={p}
                    lang={lang}
                    href={`/${lang}/products/${p.slug}/`}
                    cta={ui.viewProduct}
                    badge={ui.categories[p.category]}
                    placeholderLabel={ui.photoSoon}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {relatedPosts.length > 0 && (
          <section className="border-t border-hairline py-14 lg:py-16">
            <div className="mx-auto max-w-[1180px] px-4 sm:px-8">
              <h2 className="font-serif text-[28px] font-bold text-deep-brown">{ui.relatedArticles}</h2>
              <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.slice(0, 3).map((p) => (
                  <PostCard key={p.slug} as="h3" lang={lang as "en" | "fr" | "ar"} post={p} />
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <MobileStickyBar />
    </div>
  );
}
