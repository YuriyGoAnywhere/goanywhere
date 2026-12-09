// Shared by the homepage, the month pages and the guide pages.
// A destination uses its old destinations.json data until its record in
// src/content/destinations/ is set to draft: false. After that, the verified record wins.
// When every destination has a verified record, delete destinations.json and the "legacy" parts here.
import { getCollection, type CollectionEntry } from 'astro:content';
import legacy from '../data/destinations.json';

export type MonthInfo = {
  accommodationPerNightEur: number;
  dailyBudgetEur: number;
  flightFromEuEur: number;
  note?: string;
};

export type Destination = {
  slug: string;
  name: string;
  country: string;
  months: number[];
  budgetLabel: string;
  blurb: string;
  hasGuide: boolean; // true = verified record exists
  monthInfo?: Record<number, MonthInfo>; // only for verified records
};

function fromEntry(e: CollectionEntry<'destinations'>): Destination {
  const costs = e.data.bestMonths.map((b) => b.dailyBudgetEur);
  const lo = Math.min(...costs);
  const hi = Math.max(...costs);
  return {
    slug: e.id,
    name: e.data.name,
    country: e.data.country,
    months: e.data.bestMonths.map((b) => b.month),
    budgetLabel: lo === hi ? `about €${lo} a day` : `€${lo} to €${hi} a day`,
    blurb: e.data.summary,
    hasGuide: true,
    monthInfo: Object.fromEntries(
      e.data.bestMonths.map((b) => [
        b.month,
        {
          accommodationPerNightEur: b.accommodationPerNightEur,
          dailyBudgetEur: b.dailyBudgetEur,
          flightFromEuEur: b.flightFromEuEur,
          note: b.note,
        },
      ])
    ),
  };
}

export async function getDestinations(): Promise<Destination[]> {
  const live = (await getCollection('destinations')).filter((e) => !e.data.draft);
  const byId = new Map(live.map((e) => [e.id, e]));

  const fromLegacy: Destination[] = legacy.map((d) => {
    const entry = byId.get(d.slug);
    if (entry) return fromEntry(entry);
    return {
      slug: d.slug,
      name: d.name,
      country: d.country,
      months: d.months,
      budgetLabel: `$${d.budget[0]} to $${d.budget[1]} a day`,
      blurb: d.blurb,
      hasGuide: false,
    };
  });

  // New destinations that were never in destinations.json
  const legacySlugs = new Set(legacy.map((d) => d.slug));
  const extra = live.filter((e) => !legacySlugs.has(e.id)).map(fromEntry);

  return [...fromLegacy, ...extra];
}
