import { getCollection } from 'astro:content';

// Published posts, newest first. Drafts are added in the local preview only, never in the built site.
export async function getPosts() {
  return (await getCollection('blog', (p) => import.meta.env.DEV || !p.data.draft))
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}
