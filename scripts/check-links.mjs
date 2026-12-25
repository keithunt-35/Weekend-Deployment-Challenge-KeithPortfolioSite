#!/usr/bin/env node
/**
 * Checks every https:// link in src/data/index.ts and reports broken ones.
 *
 *   npm run check:links
 *
 * Some platforms block automated requests (LinkedIn, Instagram, Reddit, X,
 * Discord, Telegram). Those are listed as "skipped" — open them by hand.
 * Exits with code 1 if any checked link fails, so it can run in CI.
 */
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const source = readFileSync(join(root, "src/data/index.ts"), "utf8");

const BLOCKS_BOTS = [
  "linkedin.com",
  "instagram.com",
  "reddit.com",
  "x.com",
  "twitter.com",
  "discord.com",
  "t.me",
];

const urls = [...new Set(source.match(/https:\/\/[^"'`\s)]+/g) ?? [])].sort();
const UA =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36";

async function check(url) {
  const host = new URL(url).hostname.replace(/^www\./, "");
  if (BLOCKS_BOTS.some((d) => host === d || host.endsWith(`.${d}`))) {
    return { url, status: "skipped" };
  }
  try {
    const res = await fetch(url, {
      redirect: "follow",
      headers: { "User-Agent": UA },
      signal: AbortSignal.timeout(15000),
    });
    return { url, status: res.status };
  } catch (err) {
    return { url, status: `error: ${err.cause?.code ?? err.name}` };
  }
}

const results = await Promise.all(urls.map(check));
let failed = 0;
for (const r of results) {
  const ok = r.status === "skipped" || (typeof r.status === "number" && r.status < 400);
  if (!ok) failed++;
  const mark = r.status === "skipped" ? "–" : ok ? "✓" : "✗";
  console.log(`${mark} ${String(r.status).padEnd(8)} ${r.url}`);
}
console.log(`\n${results.length} links, ${failed} broken.`);
process.exit(failed ? 1 : 0);
