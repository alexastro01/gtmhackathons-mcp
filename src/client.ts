export const DEFAULT_BASE_URL = "https://gtmhackathons.com";

export type EntryFee = "free" | "paid" | "unspecified";
export type PrizeType = "cash" | "credits" | "equity" | "mixed" | "non-cash" | "pending" | "unspecified";
export type StackPolicy = "open" | "vendor-required" | "flexible" | "unspecified";

export interface HackathonEvent {
  id: string;
  slug: string;
  name: string;
  url: string;
  apply_url: string;
  organizer: string;
  description: string;
  start_date: string;
  end_date: string;
  deadline: string;
  deadline_type: string;
  format: "online" | "in-person" | "hybrid";
  location: string | null;
  prize_text: string | null;
  prize_usd: number | null;
  tags: string[];
  eligibility: string | null;
  entry_fee: EntryFee;
  prize_type: PrizeType;
  stack_policy: StackPolicy;
  stack_notes: string | null;
  platform: string | null;
}

export interface DirectoryMetrics {
  total: number;
  total_prize_usd: number;
  closing_soon_count: number;
  format_counts: Record<string, number>;
  organizers: string[];
  tag_counts: Array<{ tag: string; count: number }>;
}

export interface EventsResponse {
  events: HackathonEvent[];
  metrics: DirectoryMetrics;
}

export interface ListEventsQuery {
  format?: "online" | "in-person" | "hybrid";
  tag?: string;
  min_prize?: number;
  closing_soon?: boolean;
  q?: string;
}

export async function fetchOpenHackathons(
  query: ListEventsQuery = {},
  baseUrl = DEFAULT_BASE_URL,
  fetchFn: typeof fetch = fetch,
): Promise<EventsResponse> {
  const url = new URL("/api/events", baseUrl);
  if (query.format) url.searchParams.set("format", query.format);
  if (query.tag) url.searchParams.set("tag", query.tag);
  if (query.min_prize !== undefined) url.searchParams.set("min_prize", String(query.min_prize));
  if (query.closing_soon) url.searchParams.set("closing_soon", "1");
  if (query.q) url.searchParams.set("q", query.q);

  const response = await fetchFn(url, {
    headers: { Accept: "application/json", "User-Agent": "gtmhackathons-mcp/0.1.0" },
  });
  if (!response.ok) {
    throw new Error(`GTM Hackathons API returned HTTP ${response.status}`);
  }
  return (await response.json()) as EventsResponse;
}

export function summarizePrizesAndFees(data: EventsResponse, baseUrl = DEFAULT_BASE_URL) {
  const events = data.events;
  const prizeTypeBreakdown: Record<string, number> = {};
  const entryFeeBreakdown: Record<string, number> = {};

  for (const ev of events) {
    const pType = ev.prize_type || "unspecified";
    const fee = ev.entry_fee || "unspecified";
    prizeTypeBreakdown[pType] = (prizeTypeBreakdown[pType] ?? 0) + 1;
    entryFeeBreakdown[fee] = (entryFeeBreakdown[fee] ?? 0) + 1;
  }

  return {
    total_open_contests: events.length,
    total_announced_prize_usd: data.metrics.total_prize_usd,
    closing_soon_count: data.metrics.closing_soon_count,
    prize_type_breakdown: prizeTypeBreakdown,
    entry_fee_breakdown: entryFeeBreakdown,
    top_cash_contests: events
      .filter((e) => e.prize_usd != null)
      .sort((a, b) => (b.prize_usd ?? 0) - (a.prize_usd ?? 0))
      .slice(0, 5)
      .map((e) => ({
        name: e.name,
        organizer: e.organizer,
        prize_usd: e.prize_usd,
        prize_text: e.prize_text,
        prize_type: e.prize_type,
        entry_fee: e.entry_fee,
        deadline: e.deadline,
        directory_url: `${baseUrl}/events/${encodeURIComponent(e.slug)}`,
      })),
    guides: {
      prizes: `${baseUrl}/prizes`,
      free_contests: `${baseUrl}/free`,
    },
  };
}

export function filterByStackPolicy(
  events: HackathonEvent[],
  stackPolicy?: "open" | "flexible" | "vendor-required",
  tag?: string,
) {
  return events.filter((ev) => {
    if (stackPolicy && ev.stack_policy !== stackPolicy) return false;
    if (tag && !ev.tags.includes(tag.toLowerCase())) return false;
    return true;
  });
}

export function getPlatformComparison(platform?: string) {
  const platforms = [
    {
      id: "gtmhackathons",
      name: "GTM Hackathons",
      role: "Curated niche directory",
      sales_and_gtm_focus: "High — filters for sales, outbound, Clay, n8n, RevOps, and AI agents",
      entry_fee: "Free to browse, subscribe, query API/MCP, and submit",
      prize_types: "Cash, API credits, sponsor perks (exact terms per listing)",
      official_docs: "https://gtmhackathons.com/compare",
    },
    {
      id: "devpost",
      name: "Devpost",
      role: "Submission platform & general hackathon directory",
      sales_and_gtm_focus: "Broad — corporate AI and communication challenges mixed with general apps",
      entry_fee: "Free online registration (organizer sets eligibility)",
      prize_types: "Cash, developer hardware, sponsor perks",
      official_docs: "https://help.devpost.com/article/307-how-hackathons-on-devpost-work",
    },
    {
      id: "lablab",
      name: "Lablab.ai (Starfield Labs)",
      role: "AI hackathon platform & community",
      sales_and_gtm_focus: "Medium-high — multi-agent, MCP, and tool-building sprints",
      entry_fee: "Free online registration",
      prize_types: "Cash, partner API credits, software subscriptions, XP",
      official_docs: "https://starfieldlabs.ai/help/coming-from-lablab",
    },
    {
      id: "hackerearth",
      name: "HackerEarth",
      role: "Enterprise challenge & coding platform",
      sales_and_gtm_focus: "Selective — sponsored tracks such as ContextCon ABM & customer memory",
      entry_fee: "Free registration for public challenges",
      prize_types: "Cash awards and developer perks",
      official_docs: "https://help.hackerearth.com/registering-for-a-hackathon",
    },
    {
      id: "mlh",
      name: "Major League Hacking (MLH)",
      role: "Student hackathon league",
      sales_and_gtm_focus: "Low — primarily weekend campus/student hack days",
      entry_fee: "Free for eligible students",
      prize_types: "Sponsor tracks, hardware, swag, smaller cash pools",
      official_docs: "https://github.com/MLH/mlh-hack-days-organizer-guide/blob/main/project-submissions.md",
    },
    {
      id: "devfolio",
      name: "Devfolio",
      role: "Builder & web3/AI hackathon host",
      sales_and_gtm_focus: "Low-medium — developer tools and web3 ecosystems",
      entry_fee: "Free (select events require approval)",
      prize_types: "Cash, bounties, ecosystem grants",
      official_docs: "https://devfolio.co/hackathons",
    },
    {
      id: "luma",
      name: "Luma",
      role: "Event registration & community calendar",
      sales_and_gtm_focus: "High for regional GTM sprints — Codex GTM, Clay Clubs, n8n events",
      entry_fee: "Mostly free (host approval or occasional venue deposit)",
      prize_types: "API credits, software subscriptions, community demos",
      official_docs: "https://luma.com/",
    },
  ];

  const selected = platform
    ? platforms.filter((p) => p.id === platform.toLowerCase() || p.name.toLowerCase().includes(platform.toLowerCase()))
    : platforms;

  return {
    comparison_hub: "https://gtmhackathons.com/compare",
    head_to_head_guides: {
      devpost_vs_lablab: "https://gtmhackathons.com/compare/devpost-vs-lablab",
      devpost_vs_hackerearth: "https://gtmhackathons.com/compare/devpost-vs-hackerearth",
      devpost_vs_mlh: "https://gtmhackathons.com/compare/devpost-vs-mlh",
    },
    platforms: selected,
  };
}
