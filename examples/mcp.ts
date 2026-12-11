/**
 * Minimal zero-dependency MCP client for SimPig (Node 22+).
 * Run with: npx tsx examples/mcp.ts
 */
const MCP_URL = 'https://simpig.com/api/mcp';

async function rpc(method: string, params: Record<string, unknown> = {}, id = 1) {
  const res = await fetch(MCP_URL, {
    method: 'POST',
    headers: { 'content-type': 'application/json', accept: 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id, method, params }),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function main() {
  const tools = await rpc('tools/list', {}, 1);
  console.log('Tools:', tools.result.tools.map((t: { name: string }) => t.name));

  const dest = await rpc('tools/call', { name: 'search_destinations', arguments: { query: 'Bali', currency: 'AUD' } }, 2);
  console.log('Bali search:', JSON.stringify(dest.result.structuredContent, null, 2));

  const plans = await rpc('tools/call', { name: 'list_plans', arguments: { destination: 'japan', currency: 'USD' } }, 3);
  console.log('Japan plans (first 2):', JSON.stringify(plans.result.structuredContent.plans.slice(0, 2), null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
