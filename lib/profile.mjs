import { validHandle } from "../public/badge.mjs";

const freshFor = 300_000;
const staleFor = 3_600_000;
const cache = new Map();
const inFlight = new Map();
let retryAt = 0;

async function request(path) {
  const id = process.env.SOLVED_AC_CLIENT_ID;
  const secret = process.env.SOLVED_AC_CLIENT_SECRET;
  if (!id || !secret) return { status: 503 };
  if (Date.now() < retryAt) return { status: 429 };
  try {
    const response = await fetch("https://solved.ac/api/v4/" + path, {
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
    return { status: 200, data: await response.json() };
  } catch {
    return { status: 502 };
  }
}

async function loadProfile(handle, extended) {
  const userPath = "users/" + encodeURIComponent(handle);
  const { status, data } = await request(userPath);
  if (status !== 200) return { status };
  const tier = data?.tier ?? 0;
  if (!data || !Number.isInteger(tier) || tier < 0 || tier > 31) return { status: 502 };
  const profile = { handle, tier, rating: data.rating, solvedCount: data.solvedCount, class: data.class };
  if (!extended) return { status, profile };
  profile.currentStreak = data.currentStreak;
  profile.maxStreak = data.maxStreak;
  const histogram = data.ratingProblemsHistogram;
  if (Array.isArray(histogram) && histogram.length === 31 && histogram.every(n => Number.isSafeInteger(n) && n >= 0)) {
    profile.distribution = Array.from({ length: 6 }, (_, i) =>
      histogram.slice(1 + i * 5, 6 + i * 5).reduce((sum, count) => sum + count, 0));
  }
  const [ranking, trend] = await Promise.all([
    request("rankings/users/search?sort=rating&q=" + encodeURIComponent(handle)),
    request(userPath + "/rating/history?range=90d"),
  ]);
  const exact = ranking.data?.exact;
  if (exact?.handle?.toLowerCase() === handle) profile.rank = exact.globalRank ?? exact.rank;
  if (Array.isArray(trend.data?.history)) {
    profile.history = trend.data.history.filter(item => Number.isSafeInteger(item?.value) &&
      /^\d{4}-\d{2}-\d{2}$/.test(item.day) && Number.isFinite(Date.parse(item.day)))
      .map(({ day, value }) => ({ day, value })).sort((a, b) => a.day.localeCompare(b.day)).slice(-91);
  }
  return { status, profile };
}

export async function getProfile(value, extended = false) {
  const handle = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!validHandle(handle)) return { status: 400 };
  const cacheKey = extended ? "full:" + handle : handle;
  const now = Date.now();
  for (const [key, entry] of cache) {
    if (entry.expires + staleFor <= now) cache.delete(key);
  }
  const cached = cache.get(cacheKey);
  if (cached && cached.expires > Date.now()) return cached.result;
  if (inFlight.has(cacheKey)) return inFlight.get(cacheKey);
  // Limit concurrent distinct misses per function instance, after deduplication.
  if (inFlight.size >= 16) return cached?.result.status === 200 ? cached.result : { status: 429 };
  const pending = loadProfile(handle, extended).then((result) => {
    if (result.status === 200 || result.status === 404) {
      if (cache.size >= 512 && !cache.has(cacheKey)) cache.delete(cache.keys().next().value);
      cache.set(cacheKey, { result, expires: Date.now() + (result.status === 404 ? 60_000 : freshFor) });
    } else if (cached?.result.status === 200 && cached.expires + staleFor > Date.now()) {
      return cached.result;
    }
    return result;
  }).finally(() => inFlight.delete(cacheKey));
  inFlight.set(cacheKey, pending);
  return pending;
}
