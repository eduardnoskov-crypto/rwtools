import type { APIRoute } from 'astro';
import { categories } from '../data/catalog';
import { SITE_URL } from '../data/site';

export const GET: APIRoute = () => {
  const lastmod = new Date().toISOString().slice(0, 10);

  const pages: { path: string; priority: string; changefreq: string }[] = [
    { path: '/', priority: '1.0', changefreq: 'weekly' },
    { path: '/services/', priority: '0.9', changefreq: 'weekly' },
    ...categories.map((c) => ({
      path: `/services/${c.slug}/`,
      priority: '0.9',
      changefreq: 'monthly',
    })),
    { path: '/about/', priority: '0.6', changefreq: 'monthly' },
    { path: '/dostav/', priority: '0.6', changefreq: 'monthly' },
    { path: '/feedback/', priority: '0.6', changefreq: 'monthly' },
    { path: '/faq/', priority: '0.6', changefreq: 'monthly' },
    // /reviews/ и /news/ закрыты от индексации (noindex), пока разделы не наполнены,
    // поэтому в карту сайта не включаются.
    { path: '/privacy-policy/', priority: '0.2', changefreq: 'yearly' },
  ];

  const urls = pages
    .map(
      (page) => `  <url>
    <loc>${SITE_URL}${page.path}</loc>
    <lastmod>${lastmod}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
