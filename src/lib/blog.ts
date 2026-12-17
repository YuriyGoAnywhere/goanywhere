import { getCollection } from 'astro:content';

// Published posts, newest first.
export async function getPosts() {
  return (await getCollection('blog', (p) => !p.data.draft))
    .sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}
