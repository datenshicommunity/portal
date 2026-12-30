"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useEffect, useRef, useState } from "react";
import { FaDiscord } from "react-icons/fa6";
import { MdClose, MdMenu, MdSearch } from "react-icons/md";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/uiUtils";
import SpotlightSearch from "./searchModal";

const LINKS = [
  { label: "How to Play", href: "/play" },
  { label: "Community", href: "/community" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];

const iconButton =
  "grid size-10 shrink-0 place-items-center rounded-[10px] text-primary-50/80 transition-colors hover:bg-white/10 hover:text-white";

const Navbar = () => {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    const onPress = (e: PointerEvent) => !header.current?.contains(e.target as Node) && setMenuOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPress);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPress);
    };
  }, [menuOpen]);

  useEffect(() => setMenuOpen(false), [pathname]);

  const isCurrent = (href: string) => pathname === href || !!pathname?.startsWith(`${href}/`);

  return (
    <header
      ref={header}
      className={cn(
        "sticky top-0 z-50 border-b border-transparent transition-colors duration-300",
        (scrolled || menuOpen) && "border-white/10 bg-background/90",
        menuOpen && "bg-background",
      )}
    >
      <SpotlightSearch isOpen={searchOpen} handleClose={() => setSearchOpen(false)} />
      <div className="mx-auto flex h-[4.5rem] max-w-[1360px] items-center gap-2 px-4 md:px-8">
        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          className={cn(iconButton, "-ml-2 md:hidden")}
        >
          {menuOpen ? <MdClose size={24} /> : <MdMenu size={24} />}
        </button>

        <Link
          href="/"
          aria-label="Datenshi"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2.5 md:mr-4 lg:mr-8"
        >
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png?v=2"
            width={40}
            height={40}
          />
          <span className="text-xl font-extrabold max-[359px]:hidden">Datenshi</span>
        </Link>

        <nav aria-label="Main" className="hidden h-full items-stretch gap-1 md:flex">
          {LINKS.map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              aria-current={isCurrent(href) ? "page" : undefined}
              className={cn(
                "relative flex items-center whitespace-nowrap px-3 text-[15px] font-semibold text-primary-50/80 transition-colors hover:text-white",
                isCurrent(href) && "text-white after:absolute after:inset-x-3 after:-bottom-px after:h-0.5 after:bg-primary-300",
              )}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center gap-1">
          <button type="button" onClick={() => setSearchOpen(true)} aria-label="Search the blog" className={iconButton}>
            <MdSearch size={22} />
          </button>
          <Link href="/discord" aria-label="Discord" className={cn(iconButton, "max-sm:hidden")}>
            <FaDiscord size={20} />
          </Link>
          <Button asChild variant="outline" className="ml-1 max-sm:px-3.5 sm:ml-2">
            <a href="https://osu.datenshi.pw">
              <span className="max-lg:hidden">Open the osu! server</span>
              <span className="lg:hidden">osu! server</span>
            </a>
          </Button>
        </div>
      </div>

      {/* Above the page, not in it: closing the menu on a press must not move what is under the finger. */}
      {menuOpen && (
        <nav id="mobile-menu" aria-label="Main" className="absolute inset-x-0 top-full max-h-[calc(100dvh-4.5rem)] overflow-y-auto border-y border-white/10 bg-background px-4 pb-4 pt-2 md:hidden">
          {[{ label: "Home", href: "/" }, ...LINKS, { label: "Discord", href: "/discord" }].map(({ label, href }) => (
            <Link
              key={href}
              href={href}
              onClick={() => setMenuOpen(false)}
              aria-current={(href === "/" ? pathname === "/" : isCurrent(href)) ? "page" : undefined}
              className="block rounded-[10px] px-3 py-3 text-lg font-semibold hover:bg-muted aria-[current=page]:text-primary-200"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
    </header>
  );
};

export default Navbar;
