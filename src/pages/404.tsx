// next/image directly: the fading wrapper stays invisible if the file loads before hydration.
import Image from "next/image";
import Link from "next/link";
import React from "react";
import HeaderImage from "@/components/ui/headerImage";
import { Button } from "@/components/ui/button";

const suggestions = [
  { label: "How to Play", href: "/play" },
  { label: "Community", href: "/community" },
  { label: "About", href: "/about" },
  { label: "Discord", href: "/discord" },
];

const Custom404: React.FC = () => {
  return (
    <main className="max-w-7xl mx-auto px-6 md:px-8 min-h-[calc(100svh-4rem)] flex flex-col items-center justify-center gap-5 py-12 text-center">
      <HeaderImage className="!top-0" />
      <Image
        src="/static/images/yohane-nyasar.gif"
        alt="Yohane looking lost"
        width={320}
        height={320}
        className="w-60 h-60 md:w-80 md:h-80 object-contain"
        priority
        unoptimized
      />
      <span className="px-4 py-1 rounded-full border border-white/20 text-b3 font-bold tracking-[0.3em] text-primary-200">
        ERROR 404
      </span>
      <h1 className="text-h3 md:text-h1 font-bold leading-tight text-balance">
        Poof! The page is gone
      </h1>
      <p className="max-w-md text-b2 md:text-b1 text-primary-50/70 text-balance">
        Seems like Yohane can&rsquo;t find the page you&rsquo;re looking for...
      </p>
      <div className="flex flex-wrap justify-center gap-3 mt-2">
        <Button asChild size="lg">
          <Link href="/">Back to home</Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/blog">Read the blog</Link>
        </Button>
      </div>
      <nav aria-label="Other pages" className="flex flex-wrap justify-center gap-x-6 gap-y-2 mt-4">
        {suggestions.map((page) => (
          <Link
            key={page.href}
            href={page.href}
            className="text-b2 text-primary-50/60 hover:text-primary-200 transition-colors"
          >
            {page.label}
          </Link>
        ))}
      </nav>
    </main>
  );
};

export default Custom404;
