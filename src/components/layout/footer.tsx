import Link from "next/link";
import React from "react";
import Image from "next/image";
import { MdPause, MdPlayArrow } from "react-icons/md";
import { setStill, useStill } from "@/lib/motion";
import { FaDiscord, FaFacebook, FaGithub, FaXTwitter, FaYoutube } from "react-icons/fa6";

const socials = [
  { label: "Discord", href: "/discord", icon: FaDiscord },
  { label: "Facebook", href: "https://www.facebook.com/datenshigamesid", icon: FaFacebook },
  { label: "X", href: "https://x.com/datenshi_org", icon: FaXTwitter },
  { label: "YouTube", href: "https://www.youtube.com/@datenshicommunity", icon: FaYoutube },
  { label: "GitHub", href: "https://github.com/datenshicommunity", icon: FaGithub },
];

const columns = [
  {
    title: "Play",
    links: [
      { label: "How to Play", href: "/play" },
      { label: "Download the client", href: "https://osu.datenshi.pw/download" },
      { label: "osu! server", href: "https://osu.datenshi.pw" },
      { label: "Documentation", href: "https://docs.datenshi.pw" },
      { label: "Community", href: "/community" },
    ],
  },
  {
    title: "Blog",
    links: [
      { label: "All posts", href: "/blog" },
      { label: "osu!", href: "/blog?tag=osu" },
      { label: "Events", href: "/blog?tag=events" },
      { label: "RSS feed", href: "/feed.xml" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
      { label: "Careers", href: "/careers" },
    ],
  },
  {
    title: "Support us",
    links: [
      { label: "Donate", href: "https://osu.datenshi.pw/donate" },
      { label: "Trakteer", href: "https://trakteer.id/datenshi" },
      { label: "Ko-fi", href: "https://ko-fi.com/datenshicommunity" },
    ],
  },
];

const linkClass = "text-b2 text-primary-50/70 hover:text-primary-200 transition-colors w-fit";

const Footer = () => {
  const still = useStill();

  return (
    <footer className="relative bg-background">
      <div className="max-w-[1360px] mx-auto px-6 md:px-14 py-14 flex flex-col gap-10">
        <div className="grid grid-cols-2 gap-8 md:grid-cols-4 lg:grid-cols-[2fr_1fr_1fr_1fr_1fr]">
          <div className="col-span-2 md:col-span-4 lg:col-span-1 flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3 w-fit">
              <Image
                alt=""
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png?v=2"
                width={48}
                height={48}
              />
              <span className="text-h4 font-extrabold">Datenshi</span>
            </Link>
            <p className="text-b2 text-primary-50/70 max-w-xs">
              An osu! private server and gaming community from Indonesia.
            </p>
            <div className="flex gap-2">
              {socials.map(({ label, href, icon: Icon }) => (
                <Link
                  key={label}
                  href={href}
                  aria-label={label}
                  title={label}
                  className="grid size-10 place-items-center rounded-full border border-white/15 hover:bg-primary-500 transition-colors"
                >
                  <Icon size={18} />
                </Link>
              ))}
            </div>
          </div>
          {columns.map((column) => (
            <nav key={column.title} aria-label={column.title} className="flex flex-col gap-3">
              <h2 className="text-b2 font-bold">{column.title}</h2>
              {column.links.map((link) => (
                <Link key={link.href} href={link.href} className={linkClass}>
                  {link.label}
                </Link>
              ))}
            </nav>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-6 md:flex-row md:items-end md:justify-between">
          <div className="flex flex-col gap-1 text-b3 text-primary-50/65">
            <p suppressHydrationWarning>
              © 2020 - {new Date().getFullYear()} PT Datenshi Games Indonesia
            </p>
            <p>Not affiliated with or endorsed by ppy Pty Ltd. “osu!” belongs to its owner.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-3 shrink-0 whitespace-nowrap">
            <button
              type="button"
              onClick={(e) => {
                setStill(!still);
                // The page is shorter without motion. Stay with the button.
                e.currentTarget.scrollIntoView({ block: "nearest", behavior: "instant" });
              }}
              className={`${linkClass} flex scroll-my-24 items-center gap-1.5`}
            >
              {still ? <MdPlayArrow size={18} aria-hidden /> : <MdPause size={18} aria-hidden />}
              {still ? "Play animations" : "Pause animations"}
            </button>
            <Link href="/terms-of-service" className={linkClass}>
              Terms of Service
            </Link>
            <Link href="/privacy-policy" className={linkClass}>
              Privacy Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
