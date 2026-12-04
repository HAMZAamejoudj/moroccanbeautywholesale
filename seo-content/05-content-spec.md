# Content spec — MoroccanBeautyWholesale.com, batch 1

Read this whole file before writing. Reference material (read-only) is in
`/mnt/user-data/uploads/moroccanbeautywholesale/` (dictionaries/*.json = current site copy in EN/FR/AR,
content/blog/{en,fr,ar}/*.md = existing articles and the house style, scripts/lib/claims.mjs = banned-claims linter).

## 1. Positioning (do not drift)

The site sells **ready-to-sell (finished, labelled, packed) Moroccan beauty products in small wholesale quantities**
to **shops & concept stores, online sellers, spas, hammams, hotels & riads**. Private label here means
"your name/logo on the label from 50 pieces" — NOT formulation, contract manufacturing or raw materials in drums
(those belong to sister sites; never target "manufacturer", "contract manufacturing", "OEM", "raw material bulk drums").

## 2. Verified business facts — the ONLY commercial facts you may state

- Minimum order: **50 pieces**; products can be **mixed in one order**. Never say whether the 50 is "per product" or "in total" (unconfirmed — the linter fails on that wording).
- Reply within **24 hours on business days**, with prices, formats and shipping options.
- **Factory in Agadir** (argan region, south-west Morocco). **Office: Lot 377 N°3/6, Sidi Ghanem industrial zone, 40110 Marrakesh, Morocco** (visits by appointment).
- Works with Moroccan producers and cooperatives for products not made in-house; every order is checked and packed before it leaves.
- Custom label / own logo **from 50 pieces** (simple house brand).
- Ships **worldwide** by express courier, air or sea freight; samples travel by express courier; export documents prepared; delivery to door or to the buyer's forwarder. Carriers shown on site: DHL, FedEx, UPS, Aramex, Chronopost.
- Payments shown on site: Visa/Mastercard, Stripe, Wise, bank transfer (Attijariwafa bank).
- Documents: allowed wording is exactly "**ingredient lists and safety data sheets on request**" (FR: « listes d'ingrédients et fiches de données de sécurité sur demande »; AR: «قوائم المكونات وصحائف بيانات السلامة عند الطلب»).
- Contact: orders@moroccanbeautywholesale.com, +212 6 33 76 04 05 (WhatsApp).
- Current product range (6): cosmetic argan oil, Moroccan black soap (savon beldi), ghassoul/rhassoul clay, rose water, kessa exfoliating gloves, hammam kits. Ingredients also presented on the site (availability: "ask us"): prickly pear seed oil, aker fassi, blue nila powder.

UNKNOWN (never invent; write "on request" / « sur demande » / «عند الطلب», or simply omit):
sizes/formats/packaging, prices, INCI of OUR specific products, shelf life of OUR products, certifications (we hold none
on record), sample policy/cost, payment terms, lead times, countries served, founding year, production capacity,
lab analyses, which items are made in-house vs sourced, customer names, testimonials.

## 3. Banned words (automated linter fails the build) — all languages

EN: certified/certification/certificate, Ecocert, USDA, FDA, ISO, GMP, organic, COA, "quality tested", ethical/ethically,
leading, cruelty-free, vegan, anti-aging/anti-age, skin repair, detox, "N+ clients/customers/brands".
FR: certifié/certification/certificat, bio/biologique, COA, ISO, BPF, « qualité testée », éthique, leader/numéro un,
sans cruauté, vegan/végétalien, anti-âge, répare la peau, détox, « N clients/marques ».
AR: معتمد/مصدق/شهادة/شهادات/حاصل على، إيكوسير، عضوي/عضوية، COA/SDS/ISO/GMP (Latin letters), اختبار الجودة/مختبرة/تم اختبار،
أخلاق، رائد، القسوة، نباتي/فيجان، الشيخوخة/مضاد للتجاعيد، إصلاح البشرة، السموم/ديتوكس، «N عميل/شريك/علامة».
Exception: ONLY blog articles may use COA, SDS, certificate(s), certification, certificat, شهادة — and only to *explain*
what such documents are, never to claim we hold them. Avoid "ISO" everywhere (say "the international argan oil standard" / "Moroccan standard").
Arabic text: write صحائف بيانات السلامة rather than "SDS" outside blog.

## 4. Claims and evidence

- Cosmetic claims only (cleanses, softens, helps skin feel moisturised, adds shine, reduces the look of frizz). No medical/therapeutic
  claims (treats, cures, heals eczema/acne/psoriasis, anti-inflammatory "treatment", UV/sun protection, hair growth, wrinkle removal).
- Where you cite research, say what it actually showed and its limits (e.g. "a small 2015 study in 60 postmenopausal women…").
  Every reference must be a real, reachable URL you verified with WebSearch/WebFetch in this session (PubMed, PMC, journal DOI,
  FAO, UNESCO, government sites). No invented studies, authors, numbers, or dates. Fewer, solid references beat many weak ones.
- Traditional uses: describe as tradition ("traditionally used in the hammam to…"), not as proof.
- Include genuine precautions (patch test, avoid eyes, nut allergy note for argan, clay drying hair, etc.).

## 5. Localization (EN / FR / AR) — not word-for-word translation

- Write each language natively for its market: FR for France/Belgium/Switzerland/Quebec/Maghreb buyers
  (vocabulary: « en gros », « grossiste », « revendeur », « savon noir beldi », « ghassoul », « gant kessa », « eau de rose », « figue de Barbarie »);
  AR in clear Modern Standard Arabic for Gulf + Maghreb buyers (بالجملة، موزع، الصابون البلدي/الصابون الأسود، الغاسول، الكيس/قفاز الحمام، ماء الورد، زيت بذور التين الشوكي، العكر الفاسي، النيلة الزرقاء).
- Do quick language-specific keyword research (WebSearch in that language; look at what terms appear in FR/AR results) and set
  `primaryKeyword`/`secondaryKeywords` per language accordingly. Never invent search volumes.
- Localize titles, meta descriptions, headings, image alt text, FAQ questions (questions real buyers in that market ask).
- Same facts in every language. Same slug in every language (slug stays English).
- Length: what the intent needs. Benefits pages ~900–1400 words EN; product pages ~600–900; solution pages ~700–1000; articles ~1000–1600. No filler.
- metaTitle ≤ 60 characters (count them), metaDescription 130–155 characters (Arabic may be shorter).

## 6. File format (identical to the existing blog format)

Markdown file with YAML frontmatter. Body structure:
```
---
<frontmatter>
---
<opening paragraph = direct answer in 2–3 sentences>

## H2 sections ... (use ### for sub-sections, tables in GFM, lists)

## FAQ            <- literal heading in ALL languages, must be exactly "## FAQ"
### Question 1?
Answer...
### Question 2?
Answer...

---
<one closing CTA paragraph, 1–2 sentences, may include a link to /contact/>
```
- The literal `## FAQ` heading and the final `---` line are parsed by code. Use 4–6 FAQs. Do not put `---` anywhere else in the body.
- Do NOT put an H1 in the body (title comes from frontmatter).
- Internal links: write locale-less root paths with trailing slash; code adds the language prefix:
  `/products/`, `/products/<slug>/`, `/benefits/`, `/benefits/<slug>/`, `/blog/<slug>/`, `/spa-hammam-supplies/`,
  `/hotel-amenities/`, `/shops-online-sellers/`, `/private-label/`, `/contact/`, `/about/`.
  Use natural, descriptive anchor text in the page's language. Only link to slugs listed in §7.
- YAML: quote all strings with double quotes; escape inner double quotes; arrays in `[...]`.
- Dates: `date: "2026-12-04"`.

## 7. URL plan (only these exist)

Products (`/products/<slug>/`): `argan-oil`, `moroccan-black-soap`, `rhassoul-clay`, `rose-water`, `kessa-glove`, `hammam-kit`
Benefits (`/benefits/<slug>/`): `argan-oil`, `prickly-pear-seed-oil`, `moroccan-black-soap`, `rhassoul-clay`, `aker-fassi`, `nila-powder`, `rose-water`
Solutions: `/spa-hammam-supplies/`, `/hotel-amenities/`, `/shops-online-sellers/`
Existing blog: `wholesale-argan-oil-guide`, `moroccan-black-soap-wholesale`, `rhassoul-clay-guide`, `hammam-kit-hotels-spas`,
`importing-moroccan-cosmetics`, `private-label-moroccan-cosmetics`
New blog (batch 1): `choose-moroccan-cosmetics-supplier`, `argan-oil-vs-prickly-pear-seed-oil`, `moroccan-hammam-ritual-guide`,
`aker-fassi-nila-traditional-powders`, `cosmetic-product-documents-explained`, `argan-oil-quality-check`

Keyword intent split (avoid cannibalization):
- `/benefits/x/` = informational: "x benefits", "what is x", "how to use x".
- `/products/x/` = commercial: "x wholesale", "buy x in bulk for resale", "x supplier Morocco".
- existing blog guides = buyer how-to ("how to buy x wholesale"); new blog = comparisons, rituals, quality, documents.

## 8. Frontmatter per collection

### Benefits — `content/benefits/<lang>/<slug>.md`
```yaml
slug: "argan-oil"
title: "Argan Oil Benefits for Skin and Hair"            # H1
metaTitle: "..."
metaDescription: "..."
primaryKeyword: "..."
secondaryKeywords: ["...", "..."]
summary: "40–60 word direct answer: what it is + main cosmetic benefits."   # shown in a highlighted 'In short' box
inci: "Argania Spinosa Kernel Oil"      # generic INCI name of the ingredient (standard CosIng name), or "" if not applicable
origin: "Argan tree, south-west Morocco"  # short, localized
image: "/images/ingredients/argan-oil.webp"   # use existing: argan-oil, prickly-pear-oil, beldi-black-soap, rhassoul-clay, aker-fassi, nila-powder, rose-water (.webp under /images/ingredients/)
imageAlt: "..."                          # localized, descriptive
quickFacts:                              # 3–5 rows, factual, localized labels
  - { label: "Skin types", value: "..." }
relatedProducts: ["argan-oil"]           # product slugs from §7 (may be empty [])
relatedPosts: ["wholesale-argan-oil-guide", "argan-oil-vs-prickly-pear-seed-oil"]
references:
  - { title: "...", publisher: "PubMed / journal / FAO ...", url: "https://..." }
date: "2026-12-04"
```
Body sections (adapt headings per ingredient/language): what it is; Moroccan origin & traditional use; main cosmetic benefits for skin;
for hair (if relevant); what the research says (honest, with limits); how to use (steps); who it suits / precautions;
using it in a shop, spa or product range (commercial angle, link to product page / solution pages); FAQ; CTA.

### Products — `content/products/<lang>/<slug>.md`
```yaml
slug: "argan-oil"
name: "Cosmetic argan oil"              # short card name
title: "Cosmetic Argan Oil Wholesale, Ready to Sell"   # H1
metaTitle / metaDescription / primaryKeyword / secondaryKeywords
summary: "40–60 words: what we supply, for whom, from 50 pieces, mixed orders."
image: "/images/products/argan-oil-cosmetic.webp"   # existing: argan-oil-cosmetic, moroccan-black-soap, ghassoul-clay, moroccan-rose-water, kessa-exfoliating-glove, moroccan-hammam-kit
imageAlt: "..."
category: "oils" | "cleansing" | "clays" | "waters" | "accessories" | "kits"
audiences: ["shops", "online", "spas", "hammams", "hotels"]   # subset, fixed English keys
specs:                                   # localized labels; value only from §2 facts, else localized "On request"
  - { label: "Minimum order", value: "50 pieces (mixed orders accepted)" }
  - { label: "Formats and sizes", value: "On request" }
  - { label: "Custom label", value: "From 50 pieces" }
  - { label: "Documents", value: "Ingredient list and safety data sheet on request" }
  - { label: "Shipping", value: "Worldwide: express courier, air or sea freight" }
  - { label: "Generic INCI", value: "Argania Spinosa Kernel Oil" }   # generic name of the ingredient only, if applicable
benefitsSlug: "argan-oil"               # or "" for kessa-glove / hammam-kit
relatedProducts: ["moroccan-black-soap", "hammam-kit"]
relatedPosts: ["wholesale-argan-oil-guide"]
date: "2026-12-04"
```
Body: what it is & how it's presented to end customers; Moroccan origin; who buys it from us and how they use/sell it
(shops / spas / hotels — specific, practical); what to tell your customers (approved cosmetic wording + words to avoid);
how to use (end-user instructions, generic); storage & handling (generic good practice, not our shelf-life numbers);
ordering: 50 pieces, mixed orders, custom label, documents on request, shipping; FAQ; CTA.

### Solutions — `content/solutions/<lang>/<slug>.md`
```yaml
slug: "spa-hammam-supplies"
title / metaTitle / metaDescription / primaryKeyword / secondaryKeywords
eyebrow: "For spas and hammams"
summary: "40–60 words."
image: "/images/audience-spas.webp"     # existing: audience-spas.webp, audience-hotels.webp, audience-shops.webp
imageAlt: "..."
products: ["moroccan-black-soap", "rhassoul-clay", "kessa-glove", "rose-water", "argan-oil", "hammam-kit"]  # ordered by relevance
relatedPosts: ["..."]
date: "2026-12-04"
```
Body: the buyer's real needs; what to stock and why (per product, linked); how a first order works (50 pieces, mix, reply 24h,
samples by express courier — do not say samples are free); custom label option; practical tips specific to that business
(treatment-room vs retail use, guest bathrooms, display, explaining products to customers); FAQ; CTA.

### Blog — `content/blog/<lang>/<slug>.md` (existing schema)
```yaml
slug, title, metaTitle, metaDescription, primaryKeyword, secondaryKeywords,
category: "Ingredients" | "Buying Guide" | "Spa & Hammam" | "Export & Shipping"   # EXACT existing EN labels; FR: "Ingrédients" | "Guide d'achat" | "Spa et hammam" | "Export et livraison"; AR: "المكونات" | "دليل الشراء" | "السبا والحمام" | "التصدير والشحن"
date: "2026-12-04"
readingTime: 6
excerpt: "..."
coverImage: "short description"
coverAlt: "..."
related: ["slug", "slug"]
```
Existing blog articles use category labels — check them in uploads and reuse the same exact strings when they fit.

## 9. Quality bar
Expert, concrete, buyer-useful; short paragraphs; tables where comparing; no clichés ("liquid gold", "secret", "miracle",
"unlock", "elevate", "in today's world"); no keyword stuffing; never copy competitor sentences.
Before finishing, re-read each file: frontmatter parses (valid YAML), `## FAQ` present, final `---` + CTA present, no banned words
(grep your files against §3), all internal links are in §7, all reference URLs verified.

---

# ADDENDUM (batch 1b) — six-product catalog expansion

All rules above still apply. Updates:

## A. URL plan additions (these now exist too)
Products (`/products/<slug>/`): existing six + `rosehip-seed-oil`, `eucalyptus-massage-oil`, `henna-powder`, `blush-oil`, `aker-fassi-clay-pot` (`kessa-glove` already exists).
Benefits (`/benefits/<slug>/`): existing seven + `rosehip-seed-oil`, `eucalyptus-massage-oil`, `henna-powder`, `kessa-glove`.
Decisions: NO separate benefits page for blush oil (no informational search demand/evidence beyond the product page) and NO separate page for the aker fassi clay pot (it would cannibalize `/benefits/aker-fassi/`; the product page links there).

## B. Categories (fixed keys)
`oils` (label "Beauty and massage oils"): argan-oil, rosehip-seed-oil, eucalyptus-massage-oil
`clays` (label "Clays and powders"): rhassoul-clay, henna-powder
`makeup` (label "Traditional makeup"): blush-oil, aker-fassi-clay-pot
others unchanged (cleansing, waters, accessories, kits).

## C. Facts for the new products — NOTHING is confirmed beyond SPEC §2
- The exact formulation of **blush oil**, **eucalyptus massage oil** and the **aker fassi clay pot** is NOT confirmed. Describe what such a product typically is ("a blush oil is usually a carrier oil tinted with a plant colour…"), say the exact ingredient list is supplied on request, and make NO product-specific ingredient, INCI, colour, scent-strength or concentration claims. No INCI row in specs for these three.
- **Rosehip seed oil**: do NOT claim Moroccan origin (rosehip is not a classic Moroccan crop; origin of our oil is unconfirmed → "origin on request"). Generic INCI may be given as the CosIng name(s) for rosehip oil if verified (Rosa canina / Rosa rubiginosa — explain both exist).
- **Henna powder**: generic INCI "Lawsonia Inermis Leaf Powder" if verified. Mandatory precaution: pure henna is orange-red; "black henna" often contains PPD (para-phenylenediamine) and causes serious allergic reactions — never sell or describe black henna; patch test; check EU/your-market rules on henna as a hair dye (verify via SCCS/EU sources).
- **Eucalyptus**: precautions — not for babies/young children (1,8-cineole near face/nose), avoid eyes/mucous membranes, dilution, pregnancy caution phrased as "ask a doctor", patch test. No respiratory/medical claims (no "clears airways", "relieves pain", "anti-inflammatory"); massage/aroma/sensorial wording only.
- **Kessa glove** is a textile exfoliating mitt: benefits page = mechanical exfoliation, how to use, hygiene (personal use, wash/dry, replace), who should avoid (sensitive, broken or sunburnt skin, after shaving), not on face.
- **Images**: business photos only. Use `image: ""` for rosehip-seed-oil, eucalyptus-massage-oil, henna-powder, blush-oil (products and benefits). For `aker-fassi-clay-pot` product use `image: ""` too. For the kessa-glove benefits page use `/images/products/kessa-exfoliating-glove.webp`. Never use anything from /images/ingredients/ (those files carry another brand's name and certification badges).
- Price list wording: say "we send prices and formats on request" (not "our price list").
- Selling readiness: never say buyers can sell "the day it arrives"; say products arrive finished with no repacking/relabelling needed, and that the buyer must check their own market's rules (EU/UK: responsible person, safety report, notification).

## D. Competitor research (required)
Before writing, look at how moroccancosmetic.com, zineglob.com and soukcosmetics.com cover each product (WebFetch their relevant product/guide pages if they exist; e.g. soukcosmetics "Aker Fassi Clay Pot Lip Stain", zineglob "Relaxing Massage Oil with Argan", moroccancosmetic henna). Note their gaps (unsupported claims, thin content, missing precautions) and make our page more useful. Never copy their sentences. Include a 3–6 line competitor note per product in your final report.
