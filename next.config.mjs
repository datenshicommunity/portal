/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "standalone",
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
};

export default nextConfig;
