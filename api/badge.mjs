import { createHash } from "node:crypto";
import { motionStyles, renderBadge } from "../public/badge.mjs";
import { getProfile } from "../lib/profile.mjs";

const styleHash = createHash("sha256").update(motionStyles).digest("base64");

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end();
  }
  const { handle, layout, width, theme, icon, solved, motion, color, progress, class: classOption } = req.query;
  const { profile, status } = await getProfile(handle);
  if (!profile) {
    res.setHeader("Cache-Control", "no-store");
    return res.status(status).json({ error: status });
  }
  const svg = renderBadge(profile, { layout, width, theme, icon, solved, motion, color, progress, class: classOption });
  res.setHeader("Content-Type", "image/svg+xml; charset=utf-8");
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Content-Security-Policy", `default-src 'none'; style-src 'sha256-${styleHash}'; sandbox`);
  res.setHeader("Cache-Control", "public, max-age=300, s-maxage=900, stale-while-revalidate=3600");
  return res.status(200).send(svg);
}
