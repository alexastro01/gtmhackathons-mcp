#!/usr/bin/env node
import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import {
  DEFAULT_BASE_URL,
  fetchOpenHackathons,
  filterByStackPolicy,
  getPlatformComparison,
  summarizePrizesAndFees,
} from "./client.js";

const baseUrl = process.env.GTMHACKATHONS_BASE_URL || DEFAULT_BASE_URL;

const server = new McpServer({
  name: "gtmhackathons-mcp",
  version: "0.1.0",
});

server.registerTool(
  "list_open_hackathons",
  {
    description:
      "Query live, verified go-to-market, sales automation, RevOps, and AI agent hackathons from gtmhackathons.com.",
    inputSchema: {
      format: z.enum(["online", "in-person", "hybrid"]).optional().describe("Filter by event format"),
      tag: z.string().optional().describe("Filter by topic slug (e.g. ai-agents, sales, outbound, marketing, revops, clay, n8n)"),
      min_prize: z.number().int().min(0).optional().describe("Minimum announced USD prize pool"),
      closing_soon: z.boolean().optional().describe("Only include contests closing within 7 days"),
      q: z.string().optional().describe("Keyword search across title, organizer, description, and tags"),
    },
  },
  async (args) => {
    const data = await fetchOpenHackathons(args, baseUrl);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              directory_url: baseUrl,
              total_matching: data.events.length,
              metrics: data.metrics,
              events: data.events.map((e) => ({
                name: e.name,
                organizer: e.organizer,
                platform: e.platform,
                format: e.format,
                location: e.location,
                entry_fee: e.entry_fee,
                prize_type: e.prize_type,
                prize_usd: e.prize_usd,
                prize_text: e.prize_text,
                stack_policy: e.stack_policy,
                stack_notes: e.stack_notes,
                deadline: e.deadline,
                deadline_type: e.deadline_type,
                tags: e.tags,
                directory_url: `${baseUrl}/events/${encodeURIComponent(e.slug)}`,
                official_url: e.url,
              })),
            },
            null,
            2,
          ),
        },
      ],
    };
  },
);

server.registerTool(
  "get_prize_and_fee_summary",
  {
    description:
      "Summarize live cash pools, API credits, equity terms, and free-entry counts across open contests on gtmhackathons.com.",
    inputSchema: {},
  },
  async () => {
    const data = await fetchOpenHackathons({}, baseUrl);
    const summary = summarizePrizesAndFees(data, baseUrl);
    return {
      content: [{ type: "text", text: JSON.stringify(summary, null, 2) }],
    };
  },
);

server.registerTool(
  "find_open_stack_hackathons",
  {
    description:
      "Find open hackathons filtered by stack compatibility (open stack, flexible BYO LLM/CRM, or vendor-required) and optional topic tag.",
    inputSchema: {
      stack_policy: z
        .enum(["open", "flexible", "vendor-required"])
        .optional()
        .describe("Stack compatibility policy"),
      tag: z.string().optional().describe("Optional topic tag (e.g. ai-agents, sales, outbound, revops)"),
    },
  },
  async ({ stack_policy, tag }) => {
    const data = await fetchOpenHackathons({}, baseUrl);
    const matches = filterByStackPolicy(data.events, stack_policy, tag);
    return {
      content: [
        {
          type: "text",
          text: JSON.stringify(
            {
              open_stack_guide: `${baseUrl}/open-stack`,
              total_matching: matches.length,
              events: matches.map((e) => ({
                name: e.name,
                organizer: e.organizer,
                platform: e.platform,
                stack_policy: e.stack_policy,
                stack_notes: e.stack_notes,
                entry_fee: e.entry_fee,
                prize_text: e.prize_text,
                deadline: e.deadline,
                directory_url: `${baseUrl}/events/${encodeURIComponent(e.slug)}`,
              })),
            },
            null,
            2,
          ),
        },
      ],
    };
  },
);

server.registerTool(
  "compare_hackathon_platforms",
  {
    description:
      "Compare hackathon platforms (GTM Hackathons, Devpost, Lablab.ai / Starfield Labs, HackerEarth, MLH, Devfolio, and Luma) for sales, GTM, and AI agent builders.",
    inputSchema: {
      platform: z
        .string()
        .optional()
        .describe("Optional platform name or id filter (e.g. devpost, lablab, hackerearth, mlh, luma)"),
    },
  },
  async ({ platform }) => {
    const comparison = getPlatformComparison(platform);
    return {
      content: [{ type: "text", text: JSON.stringify(comparison, null, 2) }],
    };
  },
);

async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
}

main().catch((err) => {
  console.error("gtmhackathons-mcp fatal error:", err);
  process.exit(1);
});
