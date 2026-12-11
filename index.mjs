#!/usr/bin/env node
/**
 * SimPig MCP stdio server.
 *
 * Bridges standard MCP stdio (newline-delimited JSON-RPC 2.0) to SimPig's
 * Streamable HTTP MCP endpoint (https://simpig.com/api/mcp). Zero dependencies,
 * no API key or account required.
 */
import { createInterface } from 'node:readline';

const ENDPOINT = process.env.SIMPIG_MCP_URL || 'https://simpig.com/api/mcp';
const USER_AGENT = 'simpig-mcp/1.0.0 (stdio)';

let sessionId = null;

function writeMessage(msg) {
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function errorResponse(id, code, message) {
  return { jsonrpc: '2.0', id: id ?? null, error: { code, message } };
}

/** Extract JSON-RPC payloads from either application/json or text/event-stream. */
async function readMessages(res) {
  const ct = (res.headers.get('content-type') || '').toLowerCase();
  if (ct.includes('text/event-stream')) {
    const text = await res.text();
    const out = [];
    for (const block of text.split(/\r?\n\r?\n/)) {
      const data = block
        .split(/\r?\n/)
        .filter((l) => l.startsWith('data:'))
        .map((l) => l.slice(5).trim())
        .join('\n');
      if (!data) continue;
      try {
        out.push(JSON.parse(data));
      } catch {
        // Ignore non-JSON SSE comments/pings.
      }
    }
    return out;
  }
  const text = (await res.text()).trim();
  if (!text) return [];
  const parsed = JSON.parse(text);
  return Array.isArray(parsed) ? parsed : [parsed];
}

async function handleLine(line) {
  const trimmed = line.trim();
  if (!trimmed) return;

  let req;
  try {
    req = JSON.parse(trimmed);
  } catch {
    writeMessage(errorResponse(null, -32700, 'Parse error'));
    return;
  }

  const isNotification = req && typeof req === 'object' && !('id' in req);

  const headers = {
    'Content-Type': 'application/json',
    Accept: 'application/json, text/event-stream',
    'User-Agent': USER_AGENT,
  };
  if (sessionId) headers['Mcp-Session-Id'] = sessionId;

  try {
    const res = await fetch(ENDPOINT, {
      method: 'POST',
      headers,
      body: JSON.stringify(req),
      signal: AbortSignal.timeout(30_000),
    });

    const nextSession = res.headers.get('mcp-session-id');
    if (nextSession) sessionId = nextSession;

    if (res.status === 202 || res.status === 204 || isNotification) return;

    if (!res.ok) {
      const detail = (await res.text()).slice(0, 300) || res.statusText;
      writeMessage(errorResponse(req.id, -32000, `Upstream HTTP ${res.status}: ${detail}`));
      return;
    }

    const messages = await readMessages(res);
    for (const msg of messages) writeMessage(msg);
  } catch (err) {
    if (!isNotification) {
      const message = err instanceof Error ? err.message : String(err);
      writeMessage(errorResponse(req.id, -32000, `Request failed: ${message}`));
    }
  }
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
let chain = Promise.resolve();

rl.on('line', (line) => {
  chain = chain.then(() => handleLine(line)).catch((err) => {
    process.stderr.write(`simpig-mcp error: ${err instanceof Error ? err.message : String(err)}\n`);
  });
});

rl.on('close', () => {
  chain.finally(() => process.exit(0));
});
