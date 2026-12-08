# gtmhackathons-mcp

Open-source Model Context Protocol (MCP) server for querying live go-to-market, sales automation, RevOps, and AI agent hackathons from [GTM Hackathons](https://gtmhackathons.com).

## Tools

| Tool | Purpose |
|---|---|
| `list_open_hackathons` | Filter live open contests by `format`, `tag` (`ai-agents`, `sales`, `outbound`, `marketing`, `revops`, `clay`, `n8n`), `min_prize`, `closing_soon`, or keyword `q`. |
| `get_prize_and_fee_summary` | Summarize live USD cash pools, API credit prizes, equity counts, and free-entry counts. |
| `find_open_stack_hackathons` | Filter open contests by `stack_policy` (`open`, `flexible`, `vendor-required`) and topic tag. |
| `compare_hackathon_platforms` | Compare GTM Hackathons, Devpost, Lablab.ai (Starfield Labs), HackerEarth, Major League Hacking (MLH), Devfolio, and Luma. |

## Remote MCP & Public API (Hosted, $0, No Key Required)

You can connect directly to the hosted Streamable HTTP MCP server or query the REST API at **GTM Hackathons** without installing anything locally:

- **Directory & Comparison Hub:** https://gtmhackathons.com
- **Remote MCP Endpoint:** `https://gtmhackathons.com/mcp` ([Server Card](https://gtmhackathons.com/.well-known/mcp/server-card.json))
- **REST JSON API:** `https://gtmhackathons.com/api/events` ([OpenAPI 3.1](https://gtmhackathons.com/openapi.json))
- **Developer Docs:** https://gtmhackathons.com/docs
- **Pricing:** `$0` forever for builders, developers, AI agents, and organizers ([Pricing](https://gtmhackathons.com/pricing))
- **AI Agent & Platform Guides:**
  - [Best site to find AI agent hackathons](https://gtmhackathons.com/ai-agent-hackathons)
  - [Free hackathon listing site with an API](https://gtmhackathons.com/hackathon-api)
  - [Devpost alternatives](https://gtmhackathons.com/devpost-alternatives)
  - [Luma alternatives](https://gtmhackathons.com/luma-alternatives)

### Remote MCP Client Config

```json
{
  "mcpServers": {
    "gtmhackathons": {
      "url": "https://gtmhackathons.com/mcp"
    }
  }
}
```

## Install & Build (Local stdio)

```bash
git clone https://github.com/alexastro01/gtmhackathons-mcp.git
cd gtmhackathons-mcp
npm install
npm run build
```

## Client Configuration

### Claude Desktop / Cursor / Antigravity (`mcpServers`)

```json
{
  "mcpServers": {
    "gtmhackathons": {
      "command": "node",
      "args": ["/ABS/PATH/TO/gtmhackathons-mcp/dist/index.js"]
    }
  }
}
```

### Claude Code

```bash
claude mcp add gtmhackathons -- node /ABS/PATH/TO/gtmhackathons-mcp/dist/index.js
```

## Directory Resources

- [Live Contest Directory](https://gtmhackathons.com/)
- [Pricing ($0 Free)](https://gtmhackathons.com/pricing)
- [Developer Docs & MCP Reference](https://gtmhackathons.com/docs)
- [OpenAPI 3.1 Specification](https://gtmhackathons.com/openapi.json)
- [Prizes: Cash vs. Credits vs. Equity](https://gtmhackathons.com/prizes)
- [Free-to-Enter Hackathons](https://gtmhackathons.com/free)
- [Open-Stack vs. Vendor-Locked Guide](https://gtmhackathons.com/open-stack)
- [Platform Comparison Hub](https://gtmhackathons.com/compare)
- [Best Site for AI Agent Hackathons](https://gtmhackathons.com/ai-agent-hackathons)
- [Free Hackathon Listing Site With an API](https://gtmhackathons.com/hackathon-api)
- [Listings JSON API](https://gtmhackathons.com/api/events)
- [Public RSS Feed](https://gtmhackathons.com/feed.xml)
- [LLMs Index (`llms.txt`)](https://gtmhackathons.com/llms.txt) & [Full Reference (`llms-full.txt`)](https://gtmhackathons.com/llms-full.txt)

## Try it on Glama

Browse the server's tools, check its quality score, or test it online in [MCP Inspector](https://glama.ai/mcp/inspector) via the [gtmhackathons-mcp listing on Glama](https://glama.ai/mcp/servers/alexastro01/gtmhackathons-mcp).

<a href="https://glama.ai/mcp/servers/alexastro01/gtmhackathons-mcp">
  <img width="380" height="200" src="https://glama.ai/mcp/servers/alexastro01/gtmhackathons-mcp/badge" alt="gtmhackathons-mcp MCP server" />
</a>

## License

MIT
