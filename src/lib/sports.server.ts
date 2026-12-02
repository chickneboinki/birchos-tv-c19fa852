import { parseSportsFeed, type SportsFeed } from "./sports";

// Public schedule mirrors; DDoS protection may reject one host from datacenter IPs.
const sources = ["https://api.ppv.st/api/streams", "https://api.ppv.to/api/streams", "https://ppv.to/api/streams"];
const browserHeaders = {
  Accept: "application/json, text/plain, */*",
  "Accept-Language": "en-US,en;q=0.9",
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36",
  Origin: "https://ppv.to",
  Referer: "https://ppv.to/",
};

async function requestServerFeed(): Promise<SportsFeed> {
  let lastError: unknown;
  for (const url of sources) {
    try {
      const response = await fetch(url, { headers: browserHeaders, redirect: "follow", signal: AbortSignal.timeout(8_000) });
      if (!response.ok) throw new Error(`${url} returned ${response.status}`);
      const events = parseSportsFeed(await response.json());
      if (!events.length) throw new Error(`${url} returned no events`);
      return { events, updatedAt: Date.now(), error: null };
    } catch (error) { lastError = error; console.warn("Sports source failed", url, String(error)); }
  }
  throw lastError;
}

let cached: SportsFeed | undefined;
let pending: Promise<SportsFeed> | undefined;
export async function fetchSportsFeed(): Promise<SportsFeed> {
  if (cached && Date.now() - cached.updatedAt < 60_000) return cached;
  if (pending) return pending;
  pending = (async () => {
    try {
      cached = await requestServerFeed();
      return cached;
    } catch {
      return { events: cached?.events ?? [], updatedAt: cached?.updatedAt ?? Date.now(), error: "The sports provider is unavailable right now. Please try again shortly." };
    } finally { pending = undefined; }
  })();
  return pending;
}
