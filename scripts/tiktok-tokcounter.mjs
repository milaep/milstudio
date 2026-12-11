#!/usr/bin/env node
/**
 * Daily TikTok followers from tokcounter's public API. No account, token or secret needed.
 * Adds today's follower count to stats/history.js.
 *
 *   node scripts/tiktok-tokcounter.mjs
 *
 * Optional:
 *   TIKTOK_USERNAME     default: the @name in config.js stats.profile
 *   TIKTOK_TZ           date timezone for rows, default Asia/Jakarta
 *   TOKCOUNTER_API_BASE override the API host (used by tests)
 *   STATS_FILE          override stats/history.js (used by tests)
 *
 * Only followers are recorded: this endpoint has no per-video views.
 */

import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { writeHistory, HISTORY_FILE } from "./history-file.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = (process.env.TOKCOUNTER_API_BASE || "https://tiktok-api.tokcounter.com").replace(/\/+$/, "");
const TZ = process.env.TIKTOK_TZ || "Asia/Jakarta";

function fail(message) {
  console.error("\n✖ " + message);
  process.exit(1);
}

function username() {
  if (process.env.TIKTOK_USERNAME) return process.env.TIKTOK_USERNAME.replace(/^@/, "").trim();
  const config = readFileSync(path.join(ROOT, "config.js"), "utf8");
  const m = /profile\s*:\s*"https?:\/\/(?:www\.)?tiktok\.com\/@([\w.]+)/.exec(config);
  if (!m) fail("No TikTok username: set TIKTOK_USERNAME or stats.profile in config.js.");
  return m[1];
}

async function main() {
  const user = username();
  const res = await fetch(`${API}/user/data/${encodeURIComponent(user)}`, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(30_000),
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    fail(`tokcounter returned non-JSON (HTTP ${res.status}): ${text.slice(0, 300)}`);
  }
  if (!res.ok || body?.success === false) fail(`tokcounter could not read @${user} (HTTP ${res.status}): ${text.slice(0, 300)}`);

  const stats = body?.stats || {};
  if (!Number.isFinite(stats.followers) || stats.followers <= 0) fail(`tokcounter returned no follower count for @${user}.`);

  const date = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
  const all = writeHistory([{ date, followers: stats.followers }], {
    source: "scripts/tiktok-export.mjs and the daily TikTok sync",
  });

  const n = (v) => (typeof v === "number" ? v.toLocaleString("en-US") : "—");
  console.log(`\n✔ @${user} · ${date} (${TZ})`);
  console.log(`  followers ${n(stats.followers)}`);
  console.log(`  likes     ${n(stats.likes)}`);
  console.log(`  videos    ${n(stats.videos)}`);
  console.log(`  rows      ${all.length} in ${path.relative(ROOT, HISTORY_FILE)}`);
}

try {
  await main();
} catch (err) {
  fail(err?.message || String(err));
}
