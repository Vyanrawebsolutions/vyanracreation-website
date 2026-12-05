# Vyanra Creation — Multi-page Website V2.0

A responsive, multi-page B2B portfolio and lead-generation website for Vyanra Creation.

## Website architecture

### Core pages
- `/` — Home
- `/about/` — About Vyanra Creation
- `/services/` — Services overview
- `/services/fashion-sourcing/` — Fashion sourcing and partner selection
- `/services/product-development/` — Product development, sampling and costing
- `/services/production-quality/` — Production, quality and shipment coordination
- `/portfolio/` — Illustrative capabilities (not fabricated client case studies)
- `/insights/` — Insights index
- `/contact/` — Project enquiry

### Product category SEO landing pages
- `/categories/` — Product categories overview
- `/categories/womens-wear/` — Women's wear sourcing and development
- `/categories/mens-wear/` — Men's wear sourcing and development
- `/categories/kidswear/` — Kidswear sourcing and development
- `/categories/ethnic-wear/` — Ethnic wear sourcing and development
- `/categories/western-wear/` — Western wear sourcing and development

## Initial SEO keyword mapping

| Landing page | Primary keyword direction | Supporting topic cluster |
|---|---|---|
| Women's wear | women's wear sourcing India | women's clothing sourcing, apparel product development, dresses, tops, bottoms, coordinated sets |
| Men's wear | men's wear sourcing India | men's clothing sourcing, shirts, T-shirts, trousers, casualwear, woven and knitted apparel |
| Kidswear | kidswear sourcing India | children's clothing sourcing, babywear, toddler apparel, kids clothing development, safety and testing requirements |
| Ethnic wear | ethnic wear sourcing India | kurta, kurti, kurta sets, embroidered apparel, printed apparel, festive and occasionwear |
| Western wear | western wear sourcing India | western apparel sourcing, dresses, tops, shirts, denim, trousers, co-ords, contemporary apparel |

These are strategic keyword targets, not verified search-volume or ranking claims. Validate search demand, country-level phrasing and competitiveness using Google Keyword Planner / Search Console before final content lock.

## SEO implementation included
- Unique page title and meta description on each page
- Canonical URL on each page
- Open Graph metadata
- Organization / Service / WebPage structured data where appropriate
- `sitemap.xml` including all category pages
- `robots.txt`
- Semantic headings, descriptive image alt text and internal links
- Category links from the global navigation, homepage and category index
- Responsive mobile layouts

SEO-ready structure does not guarantee rankings. Unique expertise, useful content, technical performance, indexing, links and search demand also affect organic performance.

## How to replace website images

Images are currently illustrative remote Unsplash images. For production, use company-owned or properly licensed photos.

### Recommended approach: local images
1. Put image files in `/assets/`.
2. Open the relevant page HTML file.
3. Find the current `<img src="https://images.unsplash.com/...">` for the image.
4. Replace the URL with a local path, for example:
   `<img src="/assets/womens-wear.jpg" alt="Women's wear product development and sourcing">`
5. Keep filenames consistent when replacing an image later.

Suggested local image names:
- `hero-sourcing.jpg`
- `womens-wear.jpg`
- `mens-wear.jpg`
- `kidswear.jpg`
- `ethnic-wear.jpg`
- `western-wear.jpg`
- `apparel.jpg`
- `textiles.jpg`
- `accessories.jpg`
- `production.jpg`
- `quality.jpg`
- `development.jpg`
- `sampling.jpg`

For best presentation, use landscape images around 1600×1100 px for hero/large sections and 1200×900 px for category cards. Compress to WebP where practical, while retaining descriptive alt text.

### Where category images are used
Each category landing page has one main image in its content section, and the category index/homepage use category cards. Search for the relevant Unsplash URL in:
- `categories/womens-wear/index.html`
- `categories/mens-wear/index.html`
- `categories/kidswear/index.html`
- `categories/ethnic-wear/index.html`
- `categories/western-wear/index.html`
- `categories/index.html`
- `index.html`

## Cloudflare Pages deployment
Connect the GitHub repository. Use:
- Framework preset: None
- Build command: leave blank
- Build output directory: `/` (repository root)
- Production branch: `main`

Upload the CONTENTS of this folder to the repository root, not the containing folder.

## Important before launch
1. Confirm the public enquiry email `info@vyanracreation.com`.
2. Confirm that the service and product-category scope matches actual operating capabilities.
3. Replace illustrative photos with Vyanra-owned or properly licensed imagery.
4. Add verified company address, phone, privacy policy and any substantiated credentials.
5. The enquiry form currently opens the visitor's email app; it does not save enquiries. Connect a secure backend such as Supabase or a Cloudflare Worker before relying on it.
6. Add real case studies only after client approval and verification.
7. Validate metadata and structured data, then submit `https://vyanracreation.com/sitemap.xml` in Google Search Console after deployment.
8. Review category-specific wording for target markets (e.g. UK, US, UAE) before creating country-specific SEO pages. Avoid duplicating the same copy across country pages.
