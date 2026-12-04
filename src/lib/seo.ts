export const SITE_URL = "https://datenshi.pw";

const DEFAULT = {
  title: "Datenshi: osu! Private Server",
  description:
    "Datenshi is an osu! private server with Vanilla, Relax and ScoreV2 leaderboards. Join the community and start playing.",
};

const PAGES: Record<string, { title: string; description: string }> = {
  "/": DEFAULT,
  "/play": {
    title: "How to Play | Datenshi osu! Server",
    description: "Create an account, add -devserver datenshi.pw to your osu! shortcut and start playing on Datenshi.",
  },
  "/blog": {
    title: "News & Events | Datenshi osu! Server",
    description: "News, events and announcements from the Datenshi osu! private server.",
  },
  "/community": {
    title: "Join the Datenshi osu! Community",
    description: "Meet the Datenshi community on Discord and see moments from our events.",
  },
  "/about": {
    title: "About Datenshi",
    description: "About PT Datenshi Games Indonesia and the Datenshi osu! private server.",
  },
  "/contact": { title: "Contact | Datenshi", description: "How to contact Datenshi." },
  "/careers": { title: "Careers | Datenshi", description: "Careers at Datenshi." },
  "/terms-of-service": { title: "Terms of Service | Datenshi", description: "The terms for using Datenshi services." },
  "/privacy-policy": { title: "Privacy Policy | Datenshi", description: "How Datenshi processes your personal data." },
  "/404": { title: "Page not found | Datenshi", description: "This page does not exist." },
};

// Redirect stubs, search results and error pages stay out of search engines.
const NOINDEX = ["/404", "/_error", "/blog/search", "/discord", "/facebook", "/linkedin", "/twitch", "/youtube"];

export function pageSeo(pathname: string) {
  return {
    ...(PAGES[pathname] ?? DEFAULT),
    url: pathname === "/" ? SITE_URL : `${SITE_URL}${pathname}`,
    noindex: NOINDEX.includes(pathname),
  };
}
