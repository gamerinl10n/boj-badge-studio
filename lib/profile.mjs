import { validHandle } from "../public/badge.mjs";

const freshFor = 300_000;
const staleFor = 3_600_000;
const cache = new Map();
const inFlight = new Map();
let retryAt = 0;

async function loadProfile(handle) {
  const id = process.env.SOLVED_AC_CLIENT_ID;
  const secret = process.env.SOLVED_AC_CLIENT_SECRET;
  if (!id || !secret) return { status: 503 };
  if (Date.now() < retryAt) return { status: 429 };
  try {
    const response = await fetch("https://solved.ac/api/v4/users/" + encodeURIComponent(handle), {
      headers: { "x-client-id": id, "x-client-secret": secret, accept: "application/json" },
      redirect: "error",
      signal: AbortSignal.timeout(5000),
    });
    if (response.status === 404) return { status: 404 };
    if (response.status === 429) {
      const delay = Number(response.headers.get("retry-after")) || 60;
      retryAt = Date.now() + Math.min(3600, Math.max(1, delay)) * 1000;
      return { status: 429 };
    }
    if (!response.ok) return { status: 502 };
    const data = await response.json();
    const tier = data.tier ?? 0;
    if (!Number.isInteger(tier) || tier < 0 || tier > 31) return { status: 502 };
    return { status: 200, profile: { handle, tier, rating: data.rating, solvedCount: data.solvedCount, class: data.class } };
  } catch {
    return { status: 502 };
  }
}

export async function getProfile(value) {
  const handle = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!validHandle(handle)) return { status: 400 };
  const now = Date.now();
  for (const [key, entry] of cache) {
    if (entry.expires + staleFor <= now) cache.delete(key);
  }
  const cached = cache.get(handle);
  if (cached && cached.expires > Date.now()) return cached.result;
  if (inFlight.has(handle)) return inFlight.get(handle);
  const pending = loadProfile(handle).then((result) => {
    if (result.status === 200 || result.status === 404) {
      if (cache.size >= 512 && !cache.has(handle)) cache.delete(cache.keys().next().value);
      cache.set(handle, { result, expires: Date.now() + (result.status === 404 ? 60_000 : freshFor) });
    } else if (cached?.result.status === 200 && cached.expires + staleFor > Date.now()) {
      return cached.result;
    }
    return result;
  }).finally(() => inFlight.delete(handle));
  inFlight.set(handle, pending);
  return pending;
}
