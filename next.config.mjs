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

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
  pageExtensions: ["js", "jsx", "mdx", "md", "ts", "tsx"],
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "raw.githubusercontent.com",
        port: "",
        pathname: "/datenshicommunity/assets/**",
      },
      {
        protocol: "https",
        hostname: "imgassets.datenshi.pw",
        port: "",
        pathname: "/kurosawa/**",
      },
    ],
  },

  async redirects() {
    return [
      {
        source: "/youtube",
        destination: "https://www.youtube.com/channel/UCKwyGpWAD17sVpKwlRDhisw",
        permanent: true,
      },
    ];
  },
};

export default withMDX(nextConfig);
