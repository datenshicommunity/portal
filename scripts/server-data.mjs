// Runs before every build and saves what the osu! server says about its leaderboards, for the first view of the home page.
// The site can't ask later: Cloudflare turns away requests that come from Vercel's servers while the site is running.
// Visitors get newer data from their own browser, see getLatest() in src/lib/server.ts.
import { mkdir, writeFile } from "node:fs/promises";

const FILE = new URL("../src/data/server.json", import.meta.url);

async function ask(path) {
  try {
    const res = await fetch(`https://osu.datenshi.pw/api/v1/${path}`, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error(`status ${res.status}`);
    return await res.json();
  } catch (error) {
    // The page works without it, so an outage must not stop a build.
    console.error(`No live data from ${path}:`, error.message);
    return null;
  }
}

const [ladder, firsts, stats] = await Promise.all(["home/ladder", "home/firsts", "stats"].map(ask));
await mkdir(new URL(".", FILE), { recursive: true });
await writeFile(FILE, JSON.stringify({ ladder, firsts, stats }));
console.log(`Saved live data: ${ladder?.boards?.length ?? 0} boards, ${firsts?.scores?.length ?? 0} first places`);
