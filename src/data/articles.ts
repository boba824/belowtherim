import { getCollection, type CollectionEntry } from 'astro:content';
import { articlePath, type Language } from './i18n';

export type ArticleEntry = CollectionEntry<'articles'>;

export function sortArticles(entries: ArticleEntry[]): ArticleEntry[] {
  return [...entries].sort(
    (a, b) =>
      String(b.data.dateAdded || '').localeCompare(String(a.data.dateAdded || '')) ||
      a.data.articleId.localeCompare(b.data.articleId, undefined, { numeric: true })
  );
}

export async function getAllArticles(): Promise<ArticleEntry[]> {
  const entries = await getCollection('articles');
  return sortArticles(entries);
}

export function getArticlesByLanguage(all: ArticleEntry[], language: Language): ArticleEntry[] {
  return all.filter(entry => entry.data.language === language);
}

export function getAvailableLanguages(all: ArticleEntry[], articleId: string): Language[] {
  const langs: Language[] = [];
  if (all.some(e => e.data.articleId === articleId && e.data.language === 'hu')) langs.push('hu');
  if (all.some(e => e.data.articleId === articleId && e.data.language === 'en')) langs.push('en');
  return langs;
}

export function getRelatedArticles(
  langArticles: ArticleEntry[],
  current: ArticleEntry
): ArticleEntry[] {
  const currentTags = new Set(current.data.tags || []);
  return langArticles
    .filter(a => a.data.articleId !== current.data.articleId)
    .map(article => ({
      article,
      score: [...new Set(article.data.tags || [])].filter(tag => currentTags.has(tag)).length
    }))
    .filter(item => item.score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        String(b.article.data.dateAdded || '').localeCompare(String(a.article.data.dateAdded || '')) ||
        a.article.data.articleId.localeCompare(b.article.data.articleId, undefined, { numeric: true })
    )
    .slice(0, 3)
    .map(item => item.article);
}

export function getSeriesUrls(langArticles: ArticleEntry[], language: Language) {
  const latestSpotlight = langArticles.find(a => (a.data.tags || []).includes('in-the-spotlight'));
  const latestMjHof =
    langArticles.find(a => a.data.articleId === 'sam-smith-mj-hof-part-1-introduction') ||
    langArticles.find(a => (a.data.tags || []).includes('mj-hof'));

  return {
    latestSpotlightUrl: latestSpotlight
      ? `${articlePath(language, latestSpotlight.data.articleId)}?filter=in-the-spotlight#article`
      : '',
    latestMjHofUrl: latestMjHof
      ? `${articlePath(language, latestMjHof.data.articleId)}?filter=mj-hof#article`
      : ''
  };
}

export function getAvailableTags(langArticles: ArticleEntry[]): string[] {
  return [...new Set(langArticles.flatMap(a => a.data.tags || []))];
}
