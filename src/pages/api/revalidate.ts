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
  let probe = false;
  try {
    ({ slug, probe = false } = JSON.parse(body));
  } catch {
    return res.status(400).json({ message: "Invalid body" });
  }

  // Temporary diagnostic: shows who answers the server-to-server requests that revalidation makes
  // on this host (Cloudflare or Vercel), without revalidating anything.
  if (probe === true) {
    const url = `https://${req.headers.host}/blog`;
    const attempts = await Promise.all(
      ([{}, { "x-prerender-revalidate": "probe" }] as Record<string, string>[]).map(
        async (headers) => {
          const r = await fetch(url, { method: "HEAD", headers });
          const pick = ["server", "cf-ray", "cf-mitigated", "x-vercel-id", "x-vercel-cache"];
          return {
            headers,
            status: r.status,
            response: Object.fromEntries(pick.map((h) => [h, r.headers.get(h)])),
          };
        },
      ),
    );
    return res.json({ host: req.headers.host, attempts });
  }

  const paths = ["/", "/blog", "/blog/search"];
  if (typeof slug === "string" && /^[\w-]+$/.test(slug)) paths.push(`/blog/${slug}`);

  // Each path on its own, so one failure does not hide which pages did refresh. Only a caller
  // with a valid signature gets this far, so the reasons can be reported back to Sanity.
  const results = await Promise.allSettled(paths.map((path) => res.revalidate(path)));
  const failed = results.flatMap((result, i) =>
    result.status === "rejected" ? [{ path: paths[i], reason: String(result.reason) }] : [],
  );
  if (failed.length > 0) {
    console.error("revalidate failed", failed);
    return res.status(500).json({ message: "Revalidation failed", failed });
  }
  return res.json({ revalidated: paths });
}
