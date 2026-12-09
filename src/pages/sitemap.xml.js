import { getPosts } from '../lib/content.js';
import { withBase } from '../lib/paths.js';
import { xml } from '../lib/xml.js';
export async function GET({ site }) {
  const paths = [
    '/',
    ...(await getPosts()).map((p) => '/entry/' + p.slug + '/'),
  ];
  return new Response(
    '<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
      paths
        .map(
          (p) =>
            '<url><loc>' + xml(new URL(withBase(p), site)) + '</loc></url>',
        )
        .join('') +
      '</urlset>',
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
}
