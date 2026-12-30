// Put this file at src/content.config.ts (Astro 5+ content collections).
// One .md file per destination in src/content/destinations/.
// Files starting with "_" are ignored by the loader, so _TEMPLATE.md is never built.
import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// One entry per month in which the destination is a good pick.
// A month page (e.g. /where-to-go-in-march/) is built by filtering destinations
// whose bestMonths contains that month, so costs live here, per month.
const bestMonth = z.object({
  month: z.number().int().min(1).max(12),          // 1 = January ... 12 = December
  accommodationPerNightEur: z.number().min(0),      // ONE definition everywhere, see CONTENT-WORKFLOW.md
  dailyBudgetEur: z.number().min(0),                // food, local transport, activities; excludes flights
  flightFromEuEur: z.number().min(0),               // typical return fare from a major EU hub
  tempMaxC: z.number(),
  rain: z.enum(['low', 'medium', 'high']),
  note: z.string().optional(),                      // e.g. "Before the Easter price jump"
});

const source = z.object({
  label: z.string(),
  url: z.string().url(),
});

const destinations = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/destinations' }),
  schema: z.object({
    name: z.string(),                               // "Bangkok and islands"
    country: z.string(),
    summary: z.string().max(220),                   // shown on the month-page card
    bestMonths: z.array(bestMonth).min(1),
    entryRules: z.object({
      note: z.string(),                             // visa/entry summary for EU passports
      sourceUrl: z.string().url(),                  // official government page only
    }),
    sources: z.array(source).min(1),                // every number above traces back to one of these
    costsSnapshotDate: z.coerce.date(),             // when the costs were checked
    lastVerified: z.coerce.date(),                  // when everything else was checked
    image: z.string().optional(),
    draft: z.boolean().default(true),               // draft entries never appear on the site
  }),
});

// One .md file per post in src/content/blog/. The file name is the address: /blog/<file name>/.
// The page builds the weather and cost table from `picks`, using destinations.json.
const blog = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),               // shown in search results and on the blog page
    intro: z.string().optional(),                   // longer opening text for the page; the description is used without it
    published: z.coerce.date(),
    lang: z.enum(['en', 'pl']).default('en'),
    translationOf: z.string().optional(),           // file name of the English post this one translates
    city: z.string().optional(),                    // departure city, e.g. "Warsaw"; left out of trip posts
    trip: z.string().optional(),                    // trip posts: slug of the destination, whose guide then links here
    month: z.number().int().min(1).max(12),
    photo: z.string(),                              // slug of the destination whose photo is used
    photoPlace: z.string().optional(),              // caption and alt text for posts not in English
    photoAlt: z.string().optional(),
    picks: z.array(z.object({
      slug: z.string(),                             // must exist in destinations.json
      name: z.string().optional(),                  // place name for posts not in English
      flight: z.string(),                           // how to get there from the city
    })).default([]),                                // empty for trip posts, which have no comparison table
    sources: z.array(source).min(1),
    draft: z.boolean().default(true),               // draft posts only show in the local preview
  }),
});

export const collections = { destinations, blog };
