import type { ImageLoader } from "next/image";

// Sanity images are resized by Sanity's own image CDN (cdn.sanity.io), which is free on our plan,
// instead of by Vercel's image optimizer, whose Hobby quota is small. auto=format serves WebP or
// AVIF to browsers that accept them; fit=max never enlarges an image past its original size.
export const sanityLoader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(src);
  url.searchParams.set("w", String(width));
  url.searchParams.set("q", String(quality ?? 75));
  url.searchParams.set("auto", "format");
  url.searchParams.set("fit", "max");
  return url.toString();
};
