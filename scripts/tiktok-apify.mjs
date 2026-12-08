#!/usr/bin/env node
/**
 * Daily TikTok stats through Apify (clockworks/tiktok-profile-scraper), for when the official TikTok API
 * app is not approved yet. Reads the public profile, adds today to stats/history.js.
 *
 *   node scripts/tiktok-apify.mjs
 *
 * Environment:
 *   APIFY_TOKEN        Apify API token (Apify Console → Settings → API & Integrations)
 * Optional:
 *   TIKTOK_USERNAME    default: the @name in config.js stats.profile
 *   APIFY_VIDEOS       newest videos to read each day, default 40 (each one is a paid result)
 *   APIFY_ACTOR        default clockworks~tiktok-profile-scraper. Not clockworks~tiktok-scraper:
 *                      its authorMeta.fans can be days old (349,900 when the profile showed 351.3K)
 *   TIKTOK_TZ          date timezone for rows, default Asia/Jakarta
 *   APIFY_API_BASE     override the API host (used by tests)
 *   VIDEOS_FILE        override stats/tiktok-videos.json (used by tests)
 *   STATS_FILE         override stats/history.js (used by tests)
 *
 * Followers are exact. Daily views are the views the newest APIFY_VIDEOS videos gained since
 * yesterday's run (plus the full views of videos posted since then), so views on older videos
 * are not counted. Each video's count is kept in stats/tiktok-videos.json for the next run.
 */

import { readFileSync, writeFileSync, existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { readHistory, writeHistory, HISTORY_FILE } from "./history-file.mjs";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const API = (process.env.APIFY_API_BASE || "https://api.apify.com").replace(/\/+$/, "");
const ACTOR = process.env.APIFY_ACTOR || "clockworks~tiktok-profile-scraper";
const VIDEOS_FILE = process.env.VIDEOS_FILE || path.join(ROOT, "stats", "tiktok-videos.json");
const TZ = process.env.TIKTOK_TZ || "Asia/Jakarta";
const COUNT = Math.max(1, Math.min(500, parseInt(process.env.APIFY_VIDEOS || "40", 10) || 40));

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

async function runActor(token, user) {
  const input = {
    profiles: [user],
    profileScrapeSections: ["videos"],
    profileSorting: "latest",
    resultsPerPage: COUNT,
    excludePinnedPosts: false,
    shouldDownloadVideos: false,
    shouldDownloadCovers: false,
    shouldDownloadSlideshowImages: false,
    shouldDownloadAvatars: false,
    shouldDownloadMusicCovers: false,
    downloadSubtitlesOptions: "NEVER_DOWNLOAD_SUBTITLES",
    commentsPerPost: 0,
    maxFollowersPerProfile: 0,
    maxFollowingPerProfile: 0,
  };
  // Waits for the run (up to 300 s on Apify's side) and returns the dataset items.
  const res = await fetch(`${API}/v2/acts/${ACTOR}/run-sync-get-dataset-items?timeout=280&clean=true`, {
    method: "POST",
    headers: { Authorization: "Bearer " + token, "Content-Type": "application/json" },
    body: JSON.stringify(input),
    signal: AbortSignal.timeout(320_000),
  });
  const text = await res.text();
  let body;
  try {
    body = JSON.parse(text);
  } catch {
    fail(`Apify returned non-JSON (HTTP ${res.status}): ${text.slice(0, 300)}`);
  }
  if (!res.ok) fail(`Apify: ${body?.error?.message || "request failed"} (HTTP ${res.status}${body?.error?.type ? " · " + body.error.type : ""})`);
  if (!Array.isArray(body)) fail("Apify did not return a list of items.");
  return body;
}

/* The day before an ISO date, as an ISO date */
const dayBefore = (iso) => new Date(Date.parse(iso + "T00:00:00Z") - 864e5).toISOString().slice(0, 10);

async function main() {
  const token = process.env.APIFY_TOKEN?.trim();
  if (!token) fail("Missing APIFY_TOKEN.");
  const user = username();

  const items = await runActor(token, user);
  const errors = items.filter((i) => i.error || i.errorCode);
  const videos = items.filter((i) => !i.error && !i.errorCode && i.id != null && typeof i.playCount === "number");
  if (!videos.length) {
    const e = errors[0];
    fail(e ? `Apify could not read @${user}: ${e.errorCode || ""} ${e.error || ""}`.trim() : `Apify returned no videos for @${user}.`);
  }

  /* TikTok rounds this to the nearest hundred for anyone but the account owner */
  const author = videos.find((v) => typeof v.authorMeta?.fans === "number")?.authorMeta || {};
  if (typeof author.fans !== "number") fail("The Apify items have no authorMeta.fans (follower count).");

  const date = new Date().toLocaleDateString("en-CA", { timeZone: TZ });
  const now = Math.floor(Date.now() / 1000);
  const counts = Object.fromEntries(videos.map((v) => [String(v.id), v.playCount]));

  /* Views gained since yesterday's run. A video missing from yesterday's list counts in full only
     if it was posted after that run; otherwise it just moved into the window and is skipped. */
  const prev = existsSync(VIDEOS_FILE) ? JSON.parse(readFileSync(VIDEOS_FILE, "utf8")) : null;
  let views;
  if (prev && prev.date === dayBefore(date) && prev.videos) {
    views = 0;
    for (const v of videos) {
      const before = prev.videos[String(v.id)];
      if (typeof before === "number") views += Math.max(0, v.playCount - before);
      else if (Number(v.createTime) > Number(prev.capturedAt || 0)) views += v.playCount;
    }
  }

  /* Keep the first capture of a day: a second run that day would move the baseline and
     tomorrow's figure would miss the views gained in between. */
  if (!prev || !prev.date || prev.date < date) {
    writeFileSync(VIDEOS_FILE, JSON.stringify({ date, capturedAt: now, username: user, videos: counts }, null, 1) + "\n");
  }
  const all = writeHistory([{ date, followers: author.fans, views }], {
    source: "scripts/tiktok-export.mjs and the daily TikTok sync",
  });

  const n = (v) => (typeof v === "number" ? v.toLocaleString("en-US") : "—");
  console.log(`\n✔ @${user} · ${date} (${TZ})`);
  console.log(`  followers   ${n(author.fans)}`);
  console.log(`  likes       ${n(author.heart)}`);
  console.log(`  videos      ${n(author.video)} on the profile, newest ${videos.length} read`);
  console.log(`  views today ${views === undefined ? "— (no run yesterday: counts saved, daily views start tomorrow)" : n(views)}`);
  if (errors.length) console.log(`  warnings    ${errors.length} error item(s) from Apify`);
  console.log(`  rows        ${all.length} in ${path.relative(ROOT, HISTORY_FILE)}`);
}

try {
  await main();
} catch (err) {
  fail(err?.message || String(err));
}
