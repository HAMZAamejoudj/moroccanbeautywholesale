# MoroccanBeautyWholesale.com — SEO/GEO Batch 1 implementation report

Prepared 4 December 2026. Scope agreed: keep the October positioning (ready-to-sell Moroccan beauty products in small wholesale quantities for shops, online sellers, spas, hammams, hotels and riads), build in EN/FR/AR, show unknown specs as "on request", ship Batch 1 then review. Nothing has been committed to git or deployed.

## 1. Baseline (before this batch)

- Next.js 16 static export (`out/` → cPanel), trilingual `/en/ /fr/ /ar/`, non-www canonicals, hreflang + x-default, sitemap generator, `llms.txt`, permissive AI-crawler robots.txt, and an in-repo banned-claims linter. Technical base was already sound.
- Indexable pages: 6 per language (home, about, benefits hub, private label, contact, blog index) + 6 articles ×3 = **36 URLs**.
- No product pages, no catalog, no audience landing pages, no ingredient detail pages. Homepage product cards linked to blog posts or the contact page.
- `npm run lint` does not work: there is no `eslint.config.*` in the project (pre-existing).
- No Search Console / GA4 / keyword-tool access in this session, so there is no traffic, ranking or volume data. Nothing in this report is a search volume.

## 2. Competitor analysis (homepages and site structure crawled 4 Dec 2026)

| | moroccancosmetic.com | zineglob.com | soukcosmetics.com | **Us (after batch 1)** |
|---|---|---|---|---|
| Positioning | Organic ingredients + private label | Manufacturer/exporter, bulk + private label | Bulk + private label, Agadir | **Finished products, 50-piece mixed orders** |
| Product pages | 12 (`/organic-product/…`) | ~15 + many collections | 13 | **11** (6 + 5 new) |
| Benefits/guides | 6 benefit guides | almost none | 16 beauty guides | **11 benefits guides** |
| Blog | 3 posts, first-person anecdotes | 1 post | 3 posts | **12 articles** |
| Languages | EN FR AR DE | EN AR | EN FR AR DE | EN FR AR |
| MOQ stated | "flexible" | not stated | "depends" | **50 pieces, mixed** |
| Claims risk | Ecocert/USDA, "lab-tested", vegan, 24/7 vs 24–48 h conflict | FDA "Approved", USDA, ISO 22716, $0.00 prices | "100% organic", keyword stacking, mismatched alt text | **Linted: no certifications, no medical claims** |
| Evidence/references | none | none | none | **PubMed/PMC, EUR-Lex, SCCS, UNESCO, FAO cited** |

### Gap analysis

| Page / topic | Our website (before) | Competitors | Missing opportunity | Priority | Action taken |
|---|---|---|---|---|---|
| Product pages | none | all three | Commercial "x wholesale" queries had no landing page | High | Built 6, then 11 product pages ×3 languages |
| Ingredient benefits | one hub page | moroccancosmetic 6, souk 16 | Informational queries per ingredient | High | 7 (+4) evidence-based guides with references and precautions |
| Audience pages (spa, hotel, retail) | none | none (generic "for spas" lines) | **Gap nobody fills**: small spas, riads, concept stores, Etsy/Shopify sellers | High | 3 audience landing pages |
| Catalog | none | yes | Hub for internal links + ItemList schema | High | `/products/` with category filter + search |
| Buyer education (documents, supplier choice, quality testing) | 1 import article | very thin | Trust content no competitor has | High | 3 articles (documents, supplier checklist, argan quality) |
| Hammam ritual / traditional powders | partial | souk thin guides | Spa-practitioner angle with hygiene and precautions | Medium | 2 articles |
| Honest claims | yes | weak | Differentiator for AI answer engines and EU buyers | — | Kept; and removed the old "UV protection", "reduces hyperpigmentation" and "soothes inflamed skin" claims from the hub |
| Certifications page | correctly absent | claimed everywhere | Only build if certificates exist | — | Not built (no certificates on record) |

**Deliberately not built** (would cannibalize your sister sites or need facts we don't have): `/moroccan-cosmetics-manufacturer`, `/contract-manufacturing`, `/bulk-cosmetics`, `/export`, `/quality-and-certifications`, one page per minor keyword variant.

## 3. Architecture and keyword-to-page map

```
/[lang]/                      home              moroccan beauty products wholesale (existing)
/[lang]/products/             catalog           moroccan beauty products for resale (wholesale catalog)
/[lang]/products/<slug>/      11 product pages  "<product> wholesale"            (commercial)
/[lang]/benefits/             hub               moroccan cosmetic ingredients    (existing, now links to guides)
/[lang]/benefits/<slug>/      11 guides         "<ingredient> benefits / how to use" (informational)
/[lang]/spa-hammam-supplies/  audience          moroccan spa / hammam products wholesale
/[lang]/hotel-amenities/      audience          moroccan hotel amenities
/[lang]/shops-online-sellers/ audience          moroccan beauty products for resale (retail)
/[lang]/private-label/        existing          own label from 50 pieces
/[lang]/blog/<slug>/          12 articles       comparisons, rituals, quality, documents, buying how-to
```

| Page | EN primary | FR primary | AR primary |
|---|---|---|---|
| products/argan-oil | argan oil wholesale | huile d'argan cosmétique en gros | زيت الأرغان التجميلي بالجملة |
| products/moroccan-black-soap | moroccan black soap wholesale | savon noir en gros | صابون بلدي بالجملة |
| products/rhassoul-clay | rhassoul clay wholesale | ghassoul en gros | الغاسول بالجملة |
| products/rose-water | rose water wholesale | eau de rose en gros | ماء الورد بالجملة |
| products/kessa-glove | kessa glove wholesale | gant kessa en gros | كيس الحمام بالجملة |
| products/hammam-kit | moroccan hammam kit wholesale | kit hammam en gros | مجموعة الحمام المغربي بالجملة |
| benefits/argan-oil | argan oil benefits | huile d'argan bienfaits | فوائد زيت الأركان |
| benefits/prickly-pear-seed-oil | prickly pear seed oil benefits | huile de figue de barbarie bienfaits | فوائد زيت التين الشوكي |
| benefits/moroccan-black-soap | moroccan black soap benefits | savon noir bienfaits | فوائد الصابون المغربي |
| benefits/rhassoul-clay | rhassoul clay benefits | ghassoul bienfaits | فوائد الغاسول |
| benefits/aker-fassi | aker fassi benefits | aker fassi bienfaits | العكر الفاسي |
| benefits/nila-powder | blue nila powder benefits | nila bleu bienfaits | فوائد النيلة الزرقاء |
| benefits/rose-water | rose water benefits | eau de rose bienfaits | فوائد ماء الورد للوجه |
| spa-hammam-supplies | moroccan spa products wholesale | produits hammam en gros | منتجات الحمام المغربي بالجملة |
| hotel-amenities | moroccan hotel amenities | produits d'accueil hôtel | مستلزمات الضيافة للفنادق |
| shops-online-sellers | moroccan beauty products for resale | cosmétiques marocains pour revendeurs | منتجات تجميل مغربية لإعادة البيع |
| blog/choose-moroccan-cosmetics-supplier | moroccan cosmetics supplier | fournisseur cosmétiques marocains | مورد مستحضرات التجميل المغربية |
| blog/argan-oil-vs-prickly-pear-seed-oil | argan oil vs prickly pear seed oil | huile de figue de Barbarie ou huile d'argan | الفرق بين زيت الأرغان وزيت التين الشوكي |
| blog/cosmetic-product-documents-explained | cosmetic product documents | documents produit cosmétique | وثائق مستحضرات التجميل |
| blog/moroccan-hammam-ritual-guide | moroccan hammam ritual | rituel hammam marocain | الحمام المغربي |
| blog/aker-fassi-nila-traditional-powders | aker fassi and nila powder | aker fassi et poudre de nila | العكر الفاسي والنيلة الزرقاء |
| blog/argan-oil-quality-check | argan oil quality | qualité huile d'argan | جودة زيت الأرغان |

**Cannibalization watch:** the existing guides `wholesale-argan-oil-guide`, `moroccan-black-soap-wholesale`, `rhassoul-clay-guide` and `hammam-kit-hotels-spas` target almost the same phrases as the new product pages. I added a "Ready to order?" link from each guide to its product page and its benefits guide, and set a real `updated` date. **Recommended next:** retitle these four as buying guides ("How to buy … wholesale: checklist") once Search Console shows which URL Google prefers.

## 4. Implementation (files)

**New code**
- `app/lib/markdown.ts` — shared Markdown renderer (locale-prefixed internal links, external links open in a new tab, scrollable tables). The blog now uses it too.
- `app/lib/content.ts`, `app/lib/contentRoutes.ts` — Markdown collections (`content/benefits|products|solutions/<lang>/<slug>.md`). A page is generated for a language only if that translation exists, so hreflang is always reciprocal.
- `app/lib/pagesUi.ts` — localized UI strings and category list.
- `app/components/content/ContentPage.tsx`, `Cards.tsx`, `ContentJsonLd.tsx`, `SolutionRoute.tsx`, `CatalogBrowser.tsx`.
- Routes: `app/[lang]/products/page.tsx`, `app/[lang]/products/[slug]/page.tsx`, `app/[lang]/benefits/[slug]/page.tsx`, `app/[lang]/{spa-hammam-supplies,hotel-amenities,shops-online-sellers}/page.tsx`.

**Modified**
- `Header.tsx`, `Footer.tsx` — added Products and audience links. FR "Avantages" → "Bienfaits", AR "المزايا" → "الفوائد".
- `ReadyToSellProducts.tsx` — product names link to product pages; "See the full catalog" link.
- `app/[lang]/benefits/page.tsx` — links to the full guides and a guides grid.
- `ShippingSection.tsx` — duplicate marquee logos are now aria-hidden.
- `PageSchemas.tsx`, `globals.css`, `app/lib/blog.ts`.
- `dictionaries/{en,fr,ar}.json` — product slugs, audience links, honest aker fassi/nila copy, unsupported claims removed, banner images replaced.
- `scripts/build-sitemap.mjs` — adds collections and the catalog. `scripts/build-blog-covers.mjs` — 6 new covers, and existing covers are no longer rebuilt.
- `public/llms.txt`, `public/sitemap.xml`; 4 existing blog articles in 3 languages (order links, `updated` date).

**Content:** 21 benefits + 18 product + 9 audience + 18 blog files (batch 1), plus 15 product + 12 benefits files (catalog expansion). **Sitemap: 132 URLs**, up from 36.

**Structured data:** Article (guides and blog), Product (no Offer, price, rating or brand: none of these is published or confirmed), WebPage (audience pages), CollectionPage + ItemList (catalog), BreadcrumbList everywhere, and FAQPage matching the visible accordion.

## 4b. Catalog expansion (second brief)

| Product | Slug | Category | Benefits guide | Image |
|---|---|---|---|---|
| Rosehip seed oil | rosehip-seed-oil | Beauty and massage oils | /benefits/rosehip-seed-oil/ | needed |
| Eucalyptus massage oil | eucalyptus-massage-oil | Beauty and massage oils | /benefits/eucalyptus-massage-oil/ | needed |
| Henna powder | henna-powder | Clays and powders | /benefits/henna-powder/ | needed |
| Blush oil | blush-oil | Traditional makeup (new) | none (no evidence or search demand; the product page covers uses) | needed |
| Kessa glove | kessa-glove (existing) | Hammam accessories | /benefits/kessa-glove/ (new) | existing |
| Aker fassi clay pot | aker-fassi-clay-pot | Traditional makeup (new) | links to existing /benefits/aker-fassi/ (avoids cannibalization) | needed |

- **Catalog:** the category filter and product search are added to `/products/` (client-side; every card stays in the static HTML). Cards and heroes without a business photo show a neutral "Photo coming soon" placeholder.
- **Categories:** "Oils" became "Beauty and massage oils" and "Clays" became "Clays and powders", so no near-duplicate categories were created.
- **Homepage:** "See the full catalog" link.
- **Editorial calendar:** the 7 requested articles were added and prioritized in `04-editorial-plan-2027.md` §(c). Blush oil and eucalyptus articles wait until the formulations are confirmed.
- **Competitor gaps found:**
  - None of the three competitors has a rosehip page.
  - zineglob's massage oil gives no precautions and makes anxiety and circulation claims.
  - moroccancosmetic's henna page never explains black henna or PPD, and its MOQ figures contradict each other.
  - souk links its "Clay Pot Lip Stain" to a powder page.
  - Our pages add the official safety guidance (EMA eucalyptus age limits, SCCS henna opinion, Health Canada black henna warning, AAD exfoliation guidance).

## 5. Validation

A clean Linux copy (fresh `npm ci`) was used to run the build, the project's own checks, and the SEO audit. **Google Fonts could not be reached from that machine, so the fonts were stubbed in the copy only.** Please run `npm run build` on your PC before deploying.

- `tsc --noEmit`: OK (141 HTML pages generated)
- `next build` (static export): OK
- `check:links`: 0 broken internal links
- `check:content`: 0 banned claims
- `check:schema`: 0 problems
- `audit:seo`: no problems flagged
- **Headless Chrome check** (desktop 1280 px and mobile 390 px, EN and AR RTL): no horizontal overflow, no JS errors. The catalog search ("henna") and the "Traditional makeup" filter return the right products.

An independent review checked the content against 12 cited sources. Its fixes (invented formats, "sell the day it arrives" promises, one misread argan standard figure, boilerplate) were applied in all three languages.

## 6. Information that needs your confirmation

1. **Images (urgent, live site):** most of `public/images/ingredients/*.webp` are banners showing the **Moroccan Organica** brand and **100% Organic / USDA Organic / FDA / CCPB** badges. They are still on the Private Label page (about 20 images). I removed them from the Benefits hub and all new pages. The `products/ghassoul-clay.webp` jar label also reads "Moroccan Organica". Please supply clean product photos.
2. **Photos needed:** rosehip seed oil, eucalyptus massage oil, henna powder, blush oil, aker fassi clay pot (product shots). Prickly pear and nila are currently represented by workshop photos.
3. Is the 50-piece minimum **per product or per order**?
4. Formats and sizes per product, sample policy and cost, payment terms, lead times, countries served.
5. **Formulations and specs for the new products:**
   - Exact ingredient list of blush oil, eucalyptus massage oil and the aker fassi clay pot. For blush oil: what gives the colour? For the pot: are its colourants permitted for lip use in the EU (Annex IV)?
   - Rosehip: species (*Rosa canina* fruit or *Rosa rubiginosa* seed), origin, and whether it is 100% pure.
   - Henna: 100% *Lawsonia inermis* leaf? Where in Morocco is it grown?
   - The INCI "Lawsonia Inermis Leaf Powder" could not be confirmed in CosIng from here; please check it, or remove the row.
   - Prickly pear oil origin.
6. Is our rose water Damask rose (*Rosa damascena*)? Is our black soap olive-based (potassium olivate)? Is our nila pure *Indigofera* leaf powder?
7. Which items are made in Agadir and which come from partner cooperatives.
8. Can the custom label be applied to gloves and kits?
9. Real hotel, spa or shop clients who agree to be named (for case studies).
10. Arabic spelling: الأركان (dictionary, benefits) vs الأرغان (some product and blog pages). Pick one.
11. Is Moroccan Organica the same company? The October audit flagged the cross-brand overlap.

## 7. Measurement plan (needs access)

Connect **Google Search Console** (domain property), **GA4** (with a `generate_lead` event on the contact form and the WhatsApp clicks) and **Bing Webmaster Tools**. Then:

- **Day 0:** submit the sitemap and export a baseline (impressions, clicks, indexed pages, queries).
- **30 days:** all ~140 URLs indexed in all three languages; hreflang errors at 0; first impressions on product and benefits queries.
- **60 days:** non-branded impressions trend; CTR per page type; FAQ/AI Overview appearances checked manually for 20 tracked queries (EN/FR/AR).
- **90 days:** quote/WhatsApp conversions per landing page; retitle cannibalizing guides if needed; publish editorial weeks 1–13.
- **180 days:** compare against baseline; review AI-assistant citations (manual prompts in ChatGPT, Perplexity, Gemini, Copilot); plan batch 3.

## 8. Remaining opportunities (prioritized)

1. Replace the banner images on the Private Label page (claims and brand risk).
2. Configure ESLint (`eslint.config.mjs` with `eslint-config-next`) so lint runs.
3. Retitle the 4 overlapping buying guides; add footer guide links to the new articles.
4. Write editorial-calendar weeks 1–6 (see `04-editorial-plan-2027.md`).
5. After facts are confirmed: real formats tables, a sample-request flow, and an About page with founding year and team (E-E-A-T).
6. An author/reviewer profile for articles (a named person with real credentials). None was invented.
7. A dedicated contact form endpoint and lead tracking.
