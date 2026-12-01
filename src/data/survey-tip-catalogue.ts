import type { Locale } from './languages';
import { getRequiredRoutePath, translatedRoutes } from './navigation';
import { surveyTipEditorial } from './survey-tip-taxonomy';
import type { SurveyTipArticlePageData } from './yacht-survey-tips/types';

const modules = import.meta.glob<Record<string, SurveyTipArticlePageData>>(
  [
    './yacht-survey-tips/*.ts',
    './{es,ru}/yacht-survey-tips/*.ts',
    '!./yacht-survey-tips/types.ts',
  ],
  { eager: true },
);

const articleRoutes = Object.values(translatedRoutes).filter((routes) =>
  routes.en?.startsWith('/yacht-survey-tips/'),
);

function getArticle(locale: Locale, pathname: string) {
  const slug = pathname.split('/').pop();
  const prefix = locale === 'en' ? './' : `./${locale}/`;
  const entry = modules[`${prefix}yacht-survey-tips/${slug}.ts`];
  const [article] = Object.values(entry ?? {});
  const editorial = slug ? surveyTipEditorial[slug] : undefined;
  if (
    !article ||
    !editorial ||
    article.slug !== slug ||
    article.pathname !== pathname ||
    article.card.href !== pathname
  ) {
    throw new Error(
      `Missing or inconsistent Survey Tip data or taxonomy: ${pathname}`,
    );
  }
  return { article, editorial };
}

export function getSurveyTipArchive(locale: Locale) {
  return articleRoutes
    .map((routes) => {
      const target = routes[locale];
      if (!target || !routes.en)
        throw new Error('Survey Tips require EN/ES/RU routes');
      const entry = getArticle(locale, target);
      if (
        entry.article.publicationDateTime !==
        getArticle('en', routes.en).article.publicationDateTime
      ) {
        throw new Error(`Survey Tip date does not match English: ${target}`);
      }
      return entry;
    })
    .sort(
      (a, b) =>
        b.article.publicationDateTime.localeCompare(
          a.article.publicationDateTime,
        ) || a.article.slug.localeCompare(b.article.slug),
    );
}

export function getSurveyTipRecommendations(locale: Locale, slug: string) {
  const articles = getSurveyTipArchive(locale);
  const current = articles.find(({ article }) => article.slug === slug);
  if (!current) throw new Error(`Unregistered Survey Tip: ${slug}`);
  const editorialSlugs = current.editorial.related;
  const related = editorialSlugs
    ? [...new Set(editorialSlugs)]
        .filter((target) => target !== slug)
        .map((target) => {
          const match = articles.find(({ article }) => article.slug === target);
          if (!match) throw new Error(`Missing related Survey Tip: ${target}`);
          return match;
        })
    : articles
        .filter(
          ({ article, editorial }) =>
            article.slug !== slug &&
            editorial.category === current.editorial.category,
        )
        .slice(0, 3);
  return {
    topic: current.editorial.category,
    links: related.map(({ article }) => ({
      label: article.card.title,
      href: article.pathname,
    })),
    buyerGuideHref: current.editorial.buyerGuide
      ? getRequiredRoutePath('prePurchaseYachtSurveyGuide', locale)
      : undefined,
  };
}
