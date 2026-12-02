import type { APIRoute } from 'astro';
import { getAllArticles } from '../data/articles';
import { articlePath, DOMAIN } from '../data/i18n';

function escapeXml(value: string): string {
  return value.replace(/[&<>"']/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c] || c
  );
}

export const GET: APIRoute = async () => {
  const articles = await getAllArticles();
  const urls = [
    `${DOMAIN}/`,
    ...articles.map(entry => `${DOMAIN}${articlePath(entry.data.language, entry.data.articleId)}`)
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map(url => `  <url><loc>${escapeXml(url)}</loc></url>`).join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
