// Returns the public URL of a destination photo if the file exists, otherwise null.
// Save photos as public/images/destinations/<slug>.jpg (.jpeg, .webp and .png also work),
// and credit the photographer in src/data/destination-photos.json.
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function photoFor(slug: string): string | null {
  for (const ext of ['jpg', 'jpeg', 'webp', 'png']) {
    const file = join(process.cwd(), 'public', 'images', 'destinations', `${slug}.${ext}`);
    if (existsSync(file)) return `/images/destinations/${slug}.${ext}`;
  }
  return null;
}

// Smaller version for cards, saved as <slug>-card.jpg. Falls back to the full photo.
export const cardPhotoFor = (slug: string) => photoFor(`${slug}-card`) ?? photoFor(slug);
