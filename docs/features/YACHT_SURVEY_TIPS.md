# Yacht Survey Tips

Last reviewed: 2026-12-01

## Purpose

Yacht Survey Tips is a professional educational knowledge centre derived from All Yacht Service's Tuesday Survey Tips. Website articles expand a short social post into cautious, inspectable guidance; they are not a substitute for a vessel-specific survey or specialist diagnosis.

## Current architecture

- Shared types: [`src/data/yacht-survey-tips/types.ts`](../../src/data/yacht-survey-tips/types.ts).
- Hub metadata and editorial copy: [EN](../../src/data/yacht-survey-tips.ts), [ES](../../src/data/es/yacht-survey-tips.ts) and [RU](../../src/data/ru/yacht-survey-tips.ts).
- One English typed article module per slug: [`src/data/yacht-survey-tips`](../../src/data/yacht-survey-tips).
- Parallel Spanish/Russian hub and article modules: [`src/data/es`](../../src/data/es) and [`src/data/ru`](../../src/data/ru).
- Explicit localized Astro routes: English, [`src/pages/es/yacht-survey-tips`](../../src/pages/es/yacht-survey-tips) and [`src/pages/ru/yacht-survey-tips`](../../src/pages/ru/yacht-survey-tips).
- Hub card: [`src/components/SurveyArticleCard.astro`](../../src/components/SurveyArticleCard.astro).
- Shared article renderer and schema: [`src/components/SurveyTipArticlePage.astro`](../../src/components/SurveyTipArticlePage.astro).
- Original infographic assets: [`public/images/yacht-survey-tips`](../../public/images/yacht-survey-tips).
- Route equivalents: [`src/data/navigation.ts`](../../src/data/navigation.ts).

[`survey-tip-catalogue.ts`](../../src/data/survey-tip-catalogue.ts) derives archive membership from published weekly route groups in `translatedRoutes`, resolves the typed localized article by slug and sorts by its recorded publication date, newest first (slug breaks a same-date tie). No hub arrays or fixed article totals to maintain.

[`survey-tip-taxonomy.ts`](../../src/data/survey-tip-taxonomy.ts) supplies one language-neutral primary category per slug, its localized labels and descriptions, and optional editorial recommendation slugs. Keep new categories to real reader needs. Use a short curated list for cross-topic links; otherwise the shared related block suggests up to three other articles in the same topic. The optional buyer-guide link is not a second primary category. Existing article/category metadata is preserved; new modules may omit the historical `category` label in both article and card to use the taxonomy automatically.

The [shared archive](../../src/components/SurveyTipArchive.astro) emits all cards as static HTML. A small enhancement enables native radio controls, selected/focus states, a topic description and a localized live count. Without JavaScript the archive and all links remain usable. Filters do not use URL parameters, send events or create sitemap entries.

The localized [buyer guide](../../src/pages/pre-purchase-yacht-survey-guide.astro) is an evergreen educational page, not a Tuesday tip or service page. It lives outside the weekly path namespace, uses WebPage/BreadcrumbList and the existing Person/Business references, and is linked compactly in the hub and on selected preparation tips. See the [Sprint 09 review](../SURVEY_TIPS_CONTENT_ARCHITECTURE_SPRINT_09.md) for the audited inventory, editorial backlog and measurement.

## Weekly article workflow

1. Receive the final source social text and original infographic. Confirm publication date from reliable source metadata or owner input; do not guess.
2. Inspect the current local article, hub, route, schema and CSS patterns.
3. Write the English educational article from the source facts, adding explanation without inventing diagnosis, intervals or scope.
4. Create professional Spanish and Russian equivalents from the approved English source.
5. Use the same lowercase ASCII slug across EN/ES/RU under the Survey Tips path.
6. Add three typed article data modules and three explicit Astro routes.
7. Add the route group to `translatedRoutes` only after all three pages exist.
8. Add one slug/classification to the shared taxonomy. Use the same authoritative publication date in each article and card. Add related slugs only when useful; the archive and topic controls need no manual edits.
9. Store the original infographic under the article asset folder without re-creating or cropping its content. Record real dimensions.
10. Add localized image alt text, caption/social alt text, title, description and metadata.
11. Reuse the shared Article/WebPage/Business/Person schema architecture and visible Breadcrumbs.
12. Add useful related articles/services and localized Contact routes without linking to nonexistent pages.
13. Build, verify the three sitemap URLs and reciprocal hreflang/English x-default, and run all applicable regressions.
14. Deploy and request Search Console indexing only when explicitly authorized; otherwise report the local state.

For a contextual citation in a technical section, use a paragraph array of plain text and typed `{ label, href }` links. Keep existing plain-text paragraphs unchanged. Use the separate visible caption and source links to credit the original photograph and link its licence.

The repository skill [Add Tuesday Yacht Survey Tip](../../.agents/skills/add-yacht-survey-tip/SKILL.md) packages this workflow.

## Content and safety rules

- Turn a social caption into a coherent educational article; do not copy hashtags or repetitive social boilerplate.
- Use restrained surveyor wording such as “may indicate,” “visible sign,” “warrants further investigation” and “within the agreed scope.”
- Distinguish a visible observation from a cause, concealed condition, diagnosis or repair conclusion.
- Do not invent defect frequency, safety outcome, replacement interval, regulation, manufacturer requirement or survey result.
- Keep owner DIY checks conservative, non-destructive and safe. Do not instruct unqualified readers to dismantle energized, pressurized, underwater or load-bearing systems.
- A professional general survey does not automatically equal a specialist rig, engine, electrical or other inspection unless the scope says so.
- Preserve conflict, qualification and insurance boundaries in [Business and Legal](../BUSINESS_AND_LEGAL.md).
- Translate meaning and limitations professionally, not word-for-word mechanically.

## Archive design contract

- Compact knowledge-library list; no Featured Survey Advice/Featured Guide block.
- Infographic left and article summary right on desktop; stacked on mobile.
- Controlled portrait frame in the archive.
- `object-fit: contain`, complete graphic visible and important embedded text never cropped.
- Original infographics may retain English text; localized alt text and surrounding article content provide language-appropriate context.
- Current image treatment is grayscale in the site presentation.

See [Design System](../DESIGN_SYSTEM.md).

## Metadata and schema

Every article requires a unique localized SEO title, meta description, H1, standfirst and self-canonical. Route equivalents produce reciprocal EN/ES/RU hreflang and English `x-default`. Open Graph/Twitter use the original infographic and localized alt text. Shared rendering emits:

- `WebPage` with localized language and canonical page ID;
- `Article` with stable page/article IDs, publication/modified dates, image, section, author and publisher;
- `BreadcrumbList` from visible breadcrumbs;
- the stable Aleksandrs Person ID and Business provider ID.

Do not create locale-specific Person/Business entities.

## Author-spacing regression

When identifying Aleksandrs Tolkacovs' award in current author copy, use the exact
`IIMS_QUALIFICATION` from [surveyor credentials](../../src/data/surveyor-credentials.ts):
**IIMS Professional Qualification in Yacht & Small Craft Marine Surveying**.
Localize the surrounding sentence, not the award title. Keep licensed captain
and other approved biography facts. A schema job title describes the profession;
the award is a separate Person credential. Do not revise old infographic bytes
to match current author wording or imply that the company holds the award.

The article metadata component must render visible whitespace between localized prefix and the author name:

- `By Aleksandrs Tolkacovs`
- `Por Aleksandrs Tolkacovs`
- `Материал подготовил Aleksandrs Tolkacovs`

Fix spacing in the shared component, never with article-specific padded strings. Structured-data author fields remain the unmodified name.

## Validation and delivery report

Run `npm run check:survey-tips` against the built site plus the EN/ES/RU, image, schema, sitemap, route/link, type, lint, format and both indexability build checks described in [Testing and Quality](../TESTING_AND_QUALITY.md). Final handoff should state title, slug, publication date, routes, files, original image path/dimensions and credit, archive/topic and related placement, canonical/hreflang/schema/sitemap result, test results and whether any commit/push/deployment occurred.
