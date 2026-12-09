# GoAnywhere.today: content workflow

Covers the data template, the research routine, the publish checklists and the update calendar (deck slide 6, Risk 1).

## 1. Definitions (decide once, use everywhere)

- **Accommodation per night:** pick ONE definition and never mix. Suggested: cheapest private double room in a guesthouse or budget hotel, price per room. Write the definition on the site's "How we calculate costs" page.
- **Daily budget:** food, local transport and activities per person per day. Excludes flights and accommodation.
- **Flight from EU:** typical return fare from a major EU hub, in euro, for the month shown. Record the airport you used.
- **Currency:** EUR only. Convert once, at the rate on the snapshot date.
- **Best month:** weather suits the trip, crowds are manageable and prices are below the destination's peak.

## 2. Research routine (per destination, about 2 hours)

1. **Climate:** take temperature and rain from the national weather service or a climate-normals site. Record the source URL.
2. **Costs:** check at least 3 live listings or a current cost tracker for accommodation and daily spend. Take a dated snapshot, not an average from memory.
3. **Flights:** check Skyscanner or Google Flights for the month, from one fixed EU hub. Note the date checked.
4. **Entry rules:** use the official government page only. Summarise in your own words.
5. **Write the guide** from your notes. If an LLM drafts it, every number and rule must match a source you checked. LLMs invent plausible prices.
6. **Rewrite, don't copy:** sources are for research only. No pasted text.

## 3. Before setting `draft: false` (destination checklist)

- [ ] Every `bestMonths` block has all numbers filled (no 0 left)
- [ ] Each number traces to a URL in `sources`
- [ ] `entryRules.sourceUrl` is an official government page
- [ ] `costsSnapshotDate` and `lastVerified` set to the real dates
- [ ] Summary is 220 characters or fewer and states a concrete reason
- [ ] Guide sections are complete, text is original
- [ ] Image has alt text and a licence you can show
- [ ] Spelling checked (month names especially)

## 4. Month-page checklist (`/where-to-go/<month>/`)

- [ ] Lists every non-draft destination whose `bestMonths` includes this month
- [ ] At least 3 destinations before the page goes live
- [ ] Page title: "Where to go in <Month> on a budget" plus the year
- [ ] Intro of 2-3 sentences on what makes this month good for budget travel
- [ ] Each card shows name, summary, accommodation, flight, daily budget, link to the full guide
- [ ] "Last verified" date visible on the page
- [ ] Links to the previous and next month pages
- [ ] Meta description written, one sentence, under 160 characters
- [ ] Added to the sitemap, and the homepage highlights the current month

## 5. Update calendar

| When | What |
|---|---|
| Publish 4-8 weeks ahead | A month's page goes live well before the month. March goes live in January. |
| First week of each month | Refresh next month's featured destinations. Re-check their flight prices. |
| Quarterly | Re-verify costs for all live destinations. Update `costsSnapshotDate`. |
| Yearly | Re-verify climate data and entry rules. Update `lastVerified`. |
| After any change | Update the date fields so the site never shows a stale "verified" date. |

## 6. Publishing pace

- Initial target: about 30 destination guides, 12 month pages, about 10 budget-tips posts.
- At 3-4 pages a week this is roughly 12 weeks.
- Start with the next three months' pages (current season first).
