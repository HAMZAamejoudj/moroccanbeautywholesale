"use client";

import { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
import { EntryCard } from "@/components/content/Cards";
import type { EntryMeta } from "@/lib/content";

type Labels = {
  search: string;
  all: string;
  noResults: string;
  clearFilters: string;
  filterLabel: string;
  viewProduct: string;
  photoSoon: string;
  sortLabel: string;
  sortFeatured: string;
  sortAZ: string;
  sortZA: string;
  categories: Record<string, string>;
};

type Sort = "featured" | "az" | "za";

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Unified catalog: one responsive grid (2 → 3 → 4 columns) with category chips, search, count and sort.
 * Every card is in the static HTML (crawlable); filtering and sorting only re-order/hide cards client-side.
 */
export function CatalogBrowser({
  lang,
  products,
  order,
  labels,
  countLabels,
}: {
  lang: string;
  products: EntryMeta[];
  order: string[];
  labels: Labels;
  /** Pre-rendered "n products" strings indexed by n (functions can't cross the server/client boundary). */
  countLabels: string[];
}) {
  const [cat, setCat] = useState<string>("all");
  const [q, setQ] = useState("");
  const [sort, setSort] = useState<Sort>("featured");
  const cats = order.filter((c) => products.some((p) => p.category === c));
  const collator = useMemo(() => new Intl.Collator(lang), [lang]);

  // Featured: products with an authentic photo first, then by category order, then name.
  const featuredRank = (p: EntryMeta) => (p.image ? 0 : 1000) + Math.max(0, order.indexOf(p.category)) * 10;

  const visible = useMemo(() => {
    const nq = norm(q.trim());
    const list = products.filter((p) => {
      if (cat !== "all" && p.category !== cat) return false;
      if (!nq) return true;
      const hay = norm([p.name, p.title, p.summary, p.primaryKeyword, ...p.secondaryKeywords, labels.categories[p.category] ?? ""].join(" "));
      return nq.split(/\s+/).every((w) => hay.includes(w));
    });
    return [...list].sort((a, b) => {
      if (sort === "az") return collator.compare(a.name, b.name);
      if (sort === "za") return collator.compare(b.name, a.name);
      return featuredRank(a) - featuredRank(b) || collator.compare(a.name, b.name);
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [products, cat, q, sort, collator, labels.categories]);

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: products.length };
    for (const p of products) m[p.category] = (m[p.category] ?? 0) + 1;
    return m;
  }, [products]);

  const chip = (active: boolean) =>
    `inline-flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-[13px] font-medium transition-colors sm:text-sm ${
      active
        ? "border-brand-green bg-brand-green text-white"
        : "border-[#E6DED2] bg-white text-deep-brown hover:border-brand-green/50 hover:text-brand-green"
    }`;

  const reset = () => {
    setCat("all");
    setQ("");
  };

  return (
    <div>
      {/* Toolbar */}
      <div className="border-y border-[#EFE9E0] py-4">
        <div role="group" aria-label={labels.filterLabel} className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0">
          {["all", ...cats].map((c) => (
            <button key={c} type="button" className={chip(cat === c)} aria-pressed={cat === c} onClick={() => setCat(c)}>
              {c === "all" ? labels.all : labels.categories[c]}
              <span className={`text-[11px] tabular-nums ${cat === c ? "text-white/75" : "text-warm-secondary"}`}>{counts[c]}</span>
            </button>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-warm-secondary" aria-live="polite">
            {countLabels[visible.length] ?? visible.length}
          </p>
          <div className="flex gap-2.5">
            <label className="relative block min-w-0 flex-1 sm:w-64 sm:flex-none">
              <span className="sr-only">{labels.search}</span>
              <Search className="pointer-events-none absolute start-3 top-1/2 h-4 w-4 -translate-y-1/2 text-warm-secondary" aria-hidden="true" />
              <input
                type="search"
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder={labels.search}
                className="h-10 w-full rounded-lg border border-[#E6DED2] bg-white ps-9 pe-3 text-sm text-deep-brown outline-none transition-colors placeholder:text-warm-secondary/80 focus:border-brand-green"
              />
            </label>
            <label className="relative block shrink-0">
              <span className="sr-only">{labels.sortLabel}</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value as Sort)}
                className="h-10 cursor-pointer rounded-lg border border-[#E6DED2] bg-white px-3 text-sm text-deep-brown outline-none transition-colors focus:border-brand-green"
              >
                <option value="featured">{labels.sortFeatured}</option>
                <option value="az">{labels.sortAZ}</option>
                <option value="za">{labels.sortZA}</option>
              </select>
            </label>
          </div>
        </div>
      </div>

      {/* Unified grid */}
      {visible.length === 0 ? (
        <div className="py-20 text-center">
          <p className="text-warm-secondary">{labels.noResults}</p>
          <button type="button" onClick={reset} className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-green hover:underline">
            <X className="h-4 w-4" aria-hidden="true" />
            {labels.clearFilters}
          </button>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 xl:grid-cols-4 xl:gap-6">
          {visible.map((p, i) => (
            <li key={p.slug}>
              <EntryCard
                entry={p}
                lang={lang}
                href={`/${lang}/products/${p.slug}/`}
                cta={labels.viewProduct}
                badge={labels.categories[p.category]}
                placeholderLabel={labels.photoSoon}
                priority={i < 4}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
