# SimPig eSIM MCP Server

[![SimPig eSIM — listed on Serverdex](https://serverdex.io/brand/badge.svg)](https://serverdex.io/server/com-simpig-esim?utm_source=badge)
 [![mcptry](https://mcptry.com/badge/com.simpig/esim)](https://mcptry.com/servers/com.simpig/esim) [![SimPig eSIM MCP Server MCP server – quality and maintenance score on Glama](https://glama.ai/mcp/servers/meetsidequest/simpig.com-mcp/badges/score.svg)](https://glama.ai/mcp/servers/meetsidequest/simpig.com-mcp) 
 
MCP server for buying prepaid travel eSIMs across 200+ countries and regions. **No API key, no account, and no dependencies required.**

This repository includes:
- A zero-dependency **stdio MCP server** (`index.mjs` + `Dockerfile`) that bridges local MCP clients to SimPig's hosted MCP endpoint.
- Direct **Streamable HTTP** connection details (`https://simpig.com/api/mcp`).
- Runnable REST, MCP, and A2A examples plus the Official MCP Registry manifest (`server.json`).

## Endpoints & Docs

- **MCP endpoint (Streamable HTTP):** `https://simpig.com/api/mcp`
- **MCP server card:** `https://simpig.com/.well-known/mcp/server-card.json`
- **A2A endpoint (JSON-RPC):** `https://simpig.com/api/a2a`
- **A2A agent card:** `https://simpig.com/.well-known/agent-card.json`
- **REST OpenAPI 3.1:** `https://simpig.com/api/v1/openapi.json`
- **Agent guide:** `https://simpig.com/agents.md`
- **Full docs:** `https://simpig.com/developers`

## Connect via MCP

### Option 1: Remote Streamable HTTP (no install)

```json
{
  "mcpServers": {
    "simpig": {
      "url": "https://simpig.com/api/mcp"
    }
  }
}
```

### Option 2: Local stdio server (Node.js 20+)

```bash
git clone https://github.com/meetsidequest/simpig.com-mcp.git
cd simpig.com-mcp
node index.mjs
```

Claude Desktop / Cursor stdio config:

```json
{
  "mcpServers": {
    "simpig": {
      "command": "node",
      "args": ["/path/to/simpig.com-mcp/index.mjs"]
    }
  }
}
```

### Option 3: Docker

```bash
docker build -t simpig-mcp .
docker run -i --rm simpig-mcp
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

This repo includes [`server.json`](server.json) for publishing to the Official MCP Registry (`com.simpig/esim`).

## Support & Policies

- Help: https://simpig.com/help
- Refunds: https://simpig.com/refunds
- Contact: hey@simpig.com
