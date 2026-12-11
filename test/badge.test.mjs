import test from "node:test";
import assert from "node:assert/strict";
import { renderBadge, sampleProfile } from "../public/badge.mjs";
import { getProfile } from "../lib/profile.mjs";

test("tier effects, safe gradient and static fallback", () => {
  for (let tier = 0; tier <= 31; tier++) {
    const profile = sampleProfile(tier);
    const svg = renderBadge(profile, { motion: "ranked", width: "full", gradient: '"><script>' });
    assert.doesNotMatch(svg, /NaN|undefined|<script>|id="wash"/);
    assert.match(svg, /class="(pulse|orbit|rise)"/);
    assert.doesNotMatch(renderBadge(profile, { motion: "off" }), /<style>/);
  }
});

test("coalesces requests, serves stale data on outage and bounds misses", async t => {
  const env = process.env;
  const realFetch = globalThis.fetch;
  const now = Date.now;
  t.after(() => { process.env = env; globalThis.fetch = realFetch; Date.now = now; });
  process.env = { ...env, SOLVED_AC_CLIENT_ID: "mock", SOLVED_AC_CLIENT_SECRET: "mock" };
  let calls = 0;
  globalThis.fetch = async () => {
    calls++;
    return { ok: true, status: 200, json: async () => ({ tier: 8 }) };
  };
  await Promise.all([getProfile("test"), getProfile("TEST")]);
  assert.equal(calls, 1);
  Date.now = () => now() + 310000;
  globalThis.fetch = async () => ({ status: 502 });
  assert.equal((await getProfile("test")).profile.tier, 8);
  const results = await Promise.all(Array.from({length:17}, (_, i) => getProfile("user"+i)));
  assert.equal(results[16].status, 429);
  Date.now = () => now() + 4000000;
  assert.equal((await getProfile("test")).status, 502);
});
