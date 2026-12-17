// Shared by the homepage, the month pages and the guide pages.
// destinations.json is the site's destination list, with twelve monthly values (January first)
// per destination; null means no figure was found. A record in src/content/destinations/ with the
// same slug and draft: false replaces the JSON entry.
import { getCollection, type CollectionEntry } from 'astro:content';
import data from '../data/destinations.json';

export type MonthInfo = {
  accommodationPerNightEur: number;
  dailyBudgetEur: number;
  flightFromEuEur: number;
  note?: string;
};

type Range = [number, number];

export type Facts = {
  slug: string;
  name: string;
  country: string;
  months: number[];
  blurb: string;
  tempMaxC: number[];
  rain: string[];
  flight: { to: string; eur: (number | null)[] };
  // '3-star': one typical 3-star price. 'all': usual price range across all hotel classes.
  hotel: { basis: '3-star' | 'all'; area: string; eur: (number | Range | null)[] };
  apartmentEur: Range | (Range | null)[];
  hostelEur: number | null | number[]; // per person: one price for the year, or one per month
  foodPerMonthEur: number;
  transportPerMonthEur: number;
  entry: { note: string; advice?: string; sourceUrl: string };
  sources: { label: string; url: string }[];
  hostelsCounted?: number; // how many hostels the single price is based on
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
  dayCosts?: number[]; // only for destinations.json entries, January first
  facts?: Facts; // only for destinations.json entries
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

export function hostelPrice(f: Facts, month: number): number | null {
  return Array.isArray(f.hostelEur) ? f.hostelEur[month - 1] : f.hostelEur;
}

// Per person: a hostel bed (or half of a low-end hotel room where no hostel was found)
// plus one day's share of monthly food and transport costs.
function dayCost(f: Facts, month: number): number {
  const hotel = f.hotel.eur[month - 1];
  const room = Array.isArray(hotel) ? hotel[0] : hotel;
  const bed = hostelPrice(f, month) ?? (room === null ? null : room / 2);
  if (bed === null) throw new Error(`${f.slug}: no bed price for month ${month}`);
  return Math.round(bed + (f.foodPerMonthEur + f.transportPerMonthEur) / 30);
}

function fromFacts(f: Facts): Destination {
  const dayCosts = f.tempMaxC.map((_, i) => dayCost(f, i + 1));
  return {
    slug: f.slug,
    name: f.name,
    country: f.country,
    months: f.months,
    budgetLabel: `from €${Math.min(...f.months.map((m) => dayCosts[m - 1]))} a day`,
    blurb: f.blurb,
    hasGuide: false,
    dayCosts,
    facts: f,
  };
}

// The price shown on a destination's card for one month.
export function budgetFor(d: Destination, month: number): string {
  if (d.dayCosts) return `from €${d.dayCosts[month - 1]} a day`;
  const info = d.monthInfo?.[month];
  return info ? `about €${info.dailyBudgetEur} a day` : d.budgetLabel;
}

export async function getDestinations(): Promise<Destination[]> {
  const live = (await getCollection('destinations')).filter((e) => !e.data.draft);
  const byId = new Map(live.map((e) => [e.id, e]));
  const facts = data as unknown as Facts[];

  const listed = facts.map((f) => {
    const entry = byId.get(f.slug);
    return entry ? fromEntry(entry) : fromFacts(f);
  });

  // Verified destinations that are not in destinations.json
  const slugs = new Set(facts.map((f) => f.slug));
  const extra = live.filter((e) => !slugs.has(e.id)).map(fromEntry);

  return [...listed, ...extra];
}
