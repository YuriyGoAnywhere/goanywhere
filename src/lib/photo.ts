// Returns the public URL of a destination photo if the file exists, otherwise null.
// Save photos as public/images/destinations/<slug>.jpg (.jpeg, .webp and .png also work).
import { existsSync } from 'node:fs';
import { join } from 'node:path';

export function photoFor(slug: string): string | null {
  for (const ext of ['jpg', 'jpeg', 'webp', 'png']) {
    const file = join(process.cwd(), 'public', 'images', 'destinations', `${slug}.${ext}`);
    if (existsSync(file)) return `/images/destinations/${slug}.${ext}`;
  }
  return null;
}
