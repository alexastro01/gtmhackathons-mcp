# gtmhackathons-mcp

Open-source Model Context Protocol (MCP) server for querying live go-to-market, sales automation, RevOps, and AI agent hackathons from [GTM Hackathons](https://gtmhackathons.com).

## Tools

| Tool | Purpose |
|---|---|
| `list_open_hackathons` | Filter live open contests by `format`, `tag` (`ai-agents`, `sales`, `outbound`, `marketing`, `revops`, `clay`, `n8n`), `min_prize`, `closing_soon`, or keyword `q`. |
| `get_prize_and_fee_summary` | Summarize live USD cash pools, API credit prizes, equity counts, and free-entry counts. |
| `find_open_stack_hackathons` | Filter open contests by `stack_policy` (`open`, `flexible`, `vendor-required`) and topic tag. |
| `compare_hackathon_platforms` | Compare GTM Hackathons, Devpost, Lablab.ai (Starfield Labs), HackerEarth, Major League Hacking (MLH), Devfolio, and Luma. |

## Install & Build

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
- [Prizes: Cash vs. Credits vs. Equity](https://gtmhackathons.com/prizes)
- [Free-to-Enter Hackathons](https://gtmhackathons.com/free)
- [Open-Stack vs. Vendor-Locked Guide](https://gtmhackathons.com/open-stack)
- [Platform Comparison Hub](https://gtmhackathons.com/compare)
- [Listings JSON API](https://gtmhackathons.com/api/events)
- [Public RSS Feed](https://gtmhackathons.com/feed.xml)
- [LLMs Index (`llms.txt`)](https://gtmhackathons.com/llms.txt)

## License

MIT
