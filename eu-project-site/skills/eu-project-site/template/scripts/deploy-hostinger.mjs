#!/usr/bin/env node
// Deploy ./public to a Hostinger website through Hostinger's official API tool
// (@hostinger/mcp, operation "hosting_deploy").
//
//   node scripts/deploy-hostinger.mjs                 -> list websites on the account
//   node scripts/deploy-hostinger.mjs example.com     -> deploy ./public to example.com
//
// Token: env HOSTINGER_API_TOKEN, or a file named .hostinger-token in the project root.
// WARNING: deploying overwrites the website's existing contents.
import { spawn } from "node:child_process";
import { readFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const tokenFile = join(root, ".hostinger-token");
const token = process.env.HOSTINGER_API_TOKEN || (existsSync(tokenFile) ? readFileSync(tokenFile, "utf8").trim() : "");
if (!token) {
  console.error("No API token. Set HOSTINGER_API_TOKEN or create .hostinger-token in the project root.");
  process.exit(1);
}
const domain = process.argv[2];

const server = spawn("npx", ["-y", "-p", "@hostinger/mcp", "hostinger-hosting-mcp"], {
  env: { ...process.env, HOSTINGER_API_TOKEN: token },
  stdio: ["pipe", "pipe", "ignore"],
});
let buffer = "", nextId = 0;
const pending = new Map();
server.stdout.on("data", (chunk) => {
  buffer += chunk;
  let nl;
  while ((nl = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, nl);
    buffer = buffer.slice(nl + 1);
    try {
      const msg = JSON.parse(line);
      if (msg.id && pending.has(msg.id)) { pending.get(msg.id)(msg); pending.delete(msg.id); }
    } catch { /* not a JSON-RPC line */ }
  }
});
server.on("exit", (code) => { if (pending.size) { console.error(`Hostinger tool exited early (code ${code}).`); process.exit(1); } });

const send = (msg) => server.stdin.write(JSON.stringify({ jsonrpc: "2.0", ...msg }) + "\n");
const rpc = (method, params) => new Promise((resolve) => { const id = ++nextId; pending.set(id, resolve); send({ id, method, params }); });
const execute = async (operation, params) => {
  const res = await rpc("tools/call", { name: "execute", arguments: { operation, params } });
  if (res.error) throw new Error(res.error.message);
  const text = (res.result.content || []).map((c) => c.text).join("\n");
  if (res.result.isError) throw new Error(text);
  return text;
};

try {
  await rpc("initialize", { protocolVersion: "2025-06-18", capabilities: {}, clientInfo: { name: "eu-project-site-deploy", version: "1.0.0" } });
  send({ method: "notifications/initialized" });

  if (!domain) {
    console.log("Websites on this Hostinger account:\n");
    console.log(await execute("hosting_websites_list", {}));
    console.log("\nDeploy with: node scripts/deploy-hostinger.mjs <domain>");
  } else {
    console.log(`Deploying ./public to ${domain} ...`);
    console.log(await execute("hosting_deploy", { domain, path: join(root, "public"), type: "static" }));
    console.log(`\nDone. Check https://${domain}`);
  }
  server.kill();
} catch (err) {
  console.error("Failed:", err.message);
  server.kill();
  process.exit(1);
}
