[![mcptry](https://mcptry.com/badge/com.simpig/esim)](https://mcptry.com/servers/com.simpig/esim)

# SimPig MCP, A2A & REST Examples

Buy prepaid travel eSIMs for 200+ countries and regions from any AI assistant or script — **no API key, no account, no SDK required**.

- **MCP endpoint (Streamable HTTP):** `https://simpig.com/api/mcp`
- **MCP server card:** `https://simpig.com/.well-known/mcp/server-card.json`
- **A2A endpoint (JSON-RPC):** `https://simpig.com/api/a2a`
- **A2A agent card:** `https://simpig.com/.well-known/agent-card.json`
- **REST OpenAPI 3.1:** `https://simpig.com/api/v1/openapi.json`
- **Agent guide:** `https://simpig.com/agents.md`
- **Full docs:** `https://simpig.com/developers`

## Connect via MCP

### Claude Desktop / Cursor / Windsurf

Add SimPig as a remote Streamable HTTP MCP server:

```json
{
  "mcpServers": {
    "simpig": {
      "url": "https://simpig.com/api/mcp"
    }
  }
}
```

### MCP Inspector

```bash
npx @modelcontextprotocol/inspector --transport http --server-url https://simpig.com/api/mcp
```

## Tools

| Tool | Description |
|---|---|
| `search_destinations` | Search 200+ countries and regions by name, ISO code, or casual alias (e.g. `"Bali"`). |
| `list_plans` | Live prepaid data plans and prices for one destination in `USD`, `AUD`, `NZD`, `EUR`, `GBP`, `CAD`, `SGD`, or `JPY`. |
| `plans_covering` | Find a single regional/global eSIM covering a multi-stop trip (plus per-country fallbacks). |
| `get_plan` | Confirm live price and details for a specific `productId` before checkout. |
| `start_order` | Create an unpaid order for the traveller's email and return a Stripe-hosted `payUrl` + one-time `orderToken`. |
| `order_status` | Follow an order with its `orderToken` until fulfilled and retrieve one-tap install links / QR activation code. |

## Runnable Examples

- **REST (`curl`):** [`examples/rest.sh`](examples/rest.sh)
- **MCP (TypeScript / Node 22+):** [`examples/mcp.ts`](examples/mcp.ts)
- **A2A (Python 3 stdlib):** [`examples/a2a.py`](examples/a2a.py)

## Official MCP Registry

This repo includes [`server.json`](server.json) ready for publishing to the Official MCP Registry (`mcp-publisher publish`).

## Support & Policies

- Help: https://simpig.com/help
- Refunds: https://simpig.com/refunds
- Contact: hey@simpig.com
