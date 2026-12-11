import { getProfile } from "../lib/profile.mjs";

export default async function handler(req, res) {
  if (req.method !== "GET" && req.method !== "HEAD") {
    res.setHeader("Allow", "GET, HEAD");
    return res.status(405).end();
  }
  const { profile, status } = await getProfile(req.query.handle, true);
  res.setHeader("Cache-Control", status === 200 ? "public, max-age=60, s-maxage=300" : "no-store");
  return res.status(status).json(profile ?? { error: status });
}
