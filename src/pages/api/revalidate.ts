import type { NextApiRequest, NextApiResponse } from "next";
import { isValidSignature, SIGNATURE_HEADER_NAME } from "@sanity/webhook";

// Called by a Sanity webhook when a post is published, changed or deleted, so the pages that
// show it update at once instead of after the hourly revalidation.
// The signature check needs the raw body, so Next must not parse it.
export const config = { api: { bodyParser: false } };

async function readBody(req: NextApiRequest) {
  const chunks: Buffer[] = [];
  for await (const chunk of req)
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk) : chunk);
  return Buffer.concat(chunks).toString("utf8");
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") return res.status(405).json({ message: "Method not allowed" });

  // Without a secret, nobody could prove a request came from Sanity: refuse rather than accept all.
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) return res.status(503).json({ message: "Revalidation is not configured" });

  const body = await readBody(req);
  const signature = req.headers[SIGNATURE_HEADER_NAME];
  if (typeof signature !== "string" || !(await isValidSignature(body, signature, secret))) {
    return res.status(401).json({ message: "Invalid signature" });
  }

  let slug: unknown;
  try {
    slug = JSON.parse(body).slug;
  } catch {
    return res.status(400).json({ message: "Invalid body" });
  }

  const paths = ["/", "/blog", "/blog/search"];
  if (typeof slug === "string" && /^[\w-]+$/.test(slug)) paths.push(`/blog/${slug}`);

  try {
    await Promise.all(paths.map((path) => res.revalidate(path)));
  } catch (error) {
    console.error("revalidate failed", paths, error);
    return res.status(500).json({ message: "Revalidation failed" });
  }
  return res.json({ revalidated: paths });
}
