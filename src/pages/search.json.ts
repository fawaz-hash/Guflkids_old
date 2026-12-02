import type { APIRoute } from 'astro';
import { getArticles } from '../lib/format';
import { getCategory } from '../data/site';

export const GET: APIRoute = async () => {
  const articles = await getArticles();
  const index = articles.map((a) => ({
    url: `/articles/${a.id}/`,
    title: a.data.title,
    description: a.data.description,
    category: getCategory(a.data.category)?.name ?? '',
    body: (a.body ?? '').replace(/[#>*_\-\[\]()`]/g, ' ').slice(0, 4000),
  }));
  return new Response(JSON.stringify(index), { headers: { 'Content-Type': 'application/json' } });
};
