export const SITE_URL = "https://datenshi.pw";
export const SITE_NAME = "Datenshi";
export const TWITTER_HANDLE = "@datenshi_org";
export const DEFAULT_OG_IMAGE =
  "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png";

const DEFAULT = {
  title: "Datenshi | osu! Private Server Indonesia",
  description:
    "Datenshi is an osu! private server from Indonesia with Vanilla, Relax and ScoreV2 leaderboards for all four modes. Play on our own client or on osu! stable.",
};

const PAGES: Record<string, { title: string; description: string }> = {
  "/": DEFAULT,
  "/play": {
    title: "How to Play on Datenshi | osu! Private Server Indonesia",
    description:
      "Create a free account and play on Datenshi with our own client for Windows and Linux, or add -devserver datenshi.pw to your osu! stable shortcut.",
  },
  "/blog": {
    title: "News & Events | Datenshi osu! Private Server",
    description:
      "News, PP updates, events and announcements from Datenshi, the osu! private server from Indonesia.",
  },
  "/community": {
    title: "Datenshi Community | osu! Private Server Indonesia",
    description:
      "Meet the Datenshi osu! community on Discord, join our events and see moments from Indonesia's osu! private server.",
  },
  "/about": {
    title: "About Datenshi | PT Datenshi Games Indonesia",
    description:
      "PT Datenshi Games Indonesia runs Datenshi, an osu! private server from Indonesia with over 2000 registered players.",
  },
  "/contact": {
    title: "Contact | Datenshi",
    description: "Questions about the Datenshi osu! private server? Email contact@datenshi.pw.",
  },
  "/careers": {
    title: "Careers | Datenshi",
    description: "Careers at PT Datenshi Games Indonesia.",
  },
  "/terms-of-service": {
    title: "Terms of Service | Datenshi",
    description: "The terms for using Datenshi services.",
  },
  "/privacy-policy": {
    title: "Privacy Policy | Datenshi",
    description: "How Datenshi processes your personal data.",
  },
  "/404": { title: "Page not found | Datenshi", description: "This page does not exist." },
};

// Search results and error pages stay out of search engines.
const NOINDEX = ["/404", "/_error", "/blog/search"];

export function pageSeo(pathname: string) {
  return {
    ...(PAGES[pathname] ?? DEFAULT),
    url: pathname === "/" ? SITE_URL : `${SITE_URL}${pathname}`,
    noindex: NOINDEX.includes(pathname),
  };
}
