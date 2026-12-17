// Lists the homepage, calendar, Q&A, About, Privacy, every month page, every published guide and every
// blog post. Drafts are left out, and so is the blog page while it has no posts.
import type { APIRoute } from 'astro';
import { getDestinations } from '../lib/destinations';
import { getPosts } from '../lib/blog';

const months = ['january','february','march','april','may','june','july','august','september','october','november','december'];

export const GET: APIRoute = async ({ site }) => {
  const destinations = await getDestinations();
  const posts = await getPosts();
  const paths = [
    '/',
    '/calendar/',
    '/qa/',
    '/about/',
    '/privacy/',
    ...months.map((m) => `/travel-in/${m}/`),
    ...destinations.map((d) => `/destinations/${d.slug}/`),
    ...(posts.length ? ['/blog/'] : []),
    ...posts.map((p) => `/blog/${p.id}/`),
  ];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`).join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
};
