import MDX from "@next/mdx";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

const withMDX = MDX({
  extension: /\.(md|mdx)$/,
  options: {
    jsx: true,
    remarkPlugins: [remarkGfm, remarkMath],
    rehypePlugins: [rehypeKatex],
  },
});

// Report-only: violations show up in the browser console without blocking anything.
const reportOnlyCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://*.disqus.com https://*.disquscdn.com",
  "style-src 'self' 'unsafe-inline' https://cdn.jsdelivr.net https://*.disquscdn.com",
  "img-src 'self' data: https:",
  "font-src 'self' data: https://cdn.jsdelivr.net",
  "connect-src 'self' https://osu.datenshi.pw https://*.disqus.com",
  "frame-src https://www.youtube.com https://docs.google.com https://www.desmos.com https://disqus.com https://*.disqus.com",
  "object-src 'none'",
  "base-uri 'self'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'self'" },
  { key: "Content-Security-Policy-Report-Only", value: reportOnlyCsp },
];

// Short links to our social accounts. Temporary (307), so a changed invite link takes effect at once.
const socialRedirects = {
  "/discord": "https://discord.com/invite/mPJWMYmsFw",
  "/facebook": "https://www.facebook.com/datenshigamesid",
  "/linkedin": "https://www.linkedin.com/company/datenshi-games-id",
  "/twitch": "https://twitch.tv/datenshicommunity",
  "/youtube": "https://www.youtube.com/channel/UCKwyGpWAD17sVpKwlRDhisw",
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
  async redirects() {
    return Object.entries(socialRedirects).map(([source, destination]) => ({
      source,
      destination,
      permanent: false,
    }));
  },
  pageExtensions: ["js", "jsx", "mdx", "md", "ts", "tsx"],
  // Vercel's Hobby plan includes only 5k image transformations a month, and each cache miss or
  // expiry costs one. Sanity images skip the optimizer (src/lib/sanityImage.ts). For the rest,
  // keep results for 31 days instead of following GitHub's 5-minute Cache-Control, and allow
  // fewer widths and one quality so each image has fewer variants.
  images: {
    minimumCacheTTL: 2678400,
    deviceSizes: [640, 828, 1200, 1920],
    imageSizes: [64, 128, 256, 384],
    qualities: [75],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        pathname: "/datenshicommunity/assets/**",
      },
      {
        protocol: "https",
        hostname: "imgassets.datenshi.pw",
      },
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
        pathname: "/images/jhakq43z/**",
      },
    ],
  },
};

export default withMDX(nextConfig);
