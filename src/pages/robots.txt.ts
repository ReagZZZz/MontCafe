// robots.txt généré au build depuis site.json (l'URL du sitemap suit toujours le vrai domaine)
import type { APIRoute } from 'astro';
import data from '../data/site.json';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${data.site.url}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
