import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { MdOutlineSportsEsports } from "react-icons/md";
import { FaDiscord } from "react-icons/fa6";
import Moments from "@/components/ui/moments";
import PageHero from "@/components/ui/pageHero";
import SectionHeading from "@/components/ui/sectionHeading";

const ASSETS = "https://raw.githubusercontent.com/datenshicommunity/assets/master";

const closed = [
  {
    name: "Minecraft",
    launched: "April 27, 2021",
    logo: `${ASSETS}/datenshi-minecraft-500.png`,
    text: "Our Minecraft server was closed on September 3, 2025.",
  },
  {
    name: "Ragnarok",
    launched: "October 1, 2024",
    logo: `${ASSETS}/Ragnarok_Logo.png`,
    text: "Datenshi Ragnarok was closed on October 30, 2025.",
  },
];

export default function Community() {
  return (
    <main className="grow">
      <PageHero title="Inside Datenshi" subtitle="Discover what is inside our community!">
        <Button asChild size="lg">
          <Link href="/discord">Discover Datenshi</Link>
        </Button>
      </PageHero>

      <div className="max-w-7xl mx-auto px-6 md:px-8 flex flex-col gap-16 md:gap-24 pb-16 md:pb-24">
        {/* One card per community, so a new game only needs another card */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 md:gap-6">
          <div className="flex flex-col items-center gap-5 rounded-2xl bg-card border border-secondary-300/20 p-8 text-center">
            <div className="relative size-32">
              <Image
                src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png?v=2"
                alt="Datenshi Logo"
                fill
              />
            </div>
            <h2 className="text-h4 font-bold">Main Community</h2>
            <p className="text-b2 text-primary-50/70">osu! private server. Open now.</p>
            <p className="text-b3 text-primary-50/50">Launched April 12, 2020</p>
            <Button asChild className="mt-auto">
              <Link href="/play">How to join</Link>
            </Button>
          </div>
          {closed.map((community) => (
            <div
              key={community.name}
              className="flex flex-col items-center gap-5 rounded-2xl bg-card border border-white/10 p-8 text-center"
            >
              <div className="relative size-32">
                <Image src={community.logo} alt={`${community.name} logo`} fill className="object-contain" />
              </div>
              <h2 className="text-h4 font-bold">{community.name}</h2>
              <p className="text-b2 text-primary-50/70">{community.text}</p>
              <p className="text-b3 text-primary-50/50">Launched {community.launched}</p>
              <span className="mt-auto rounded-full border border-white/20 px-4 py-1 text-b3 font-bold text-neutral-mid">
                Closed
              </span>
            </div>
          ))}
          <div className="flex flex-col items-center justify-center gap-5 rounded-2xl border border-dashed border-white/20 p-8 text-center">
            <div className="grid place-items-center size-32 rounded-full bg-primary-500/40">
              <MdOutlineSportsEsports size={56} />
              <div className="flex gap-2 -mt-6 bouncing" aria-hidden>
                <span className="size-2 bg-white rounded-full"></span>
                <span className="size-2 bg-white rounded-full"></span>
                <span className="size-2 bg-white rounded-full"></span>
              </div>
            </div>
            <h2 className="text-h4 font-bold">Coming Soon</h2>
            <p className="text-b2 text-primary-50/70">More games may join Datenshi.</p>
          </div>
        </section>

        <section className="flex flex-col items-center gap-8">
          <SectionHeading title="Moments in Datenshi" />
          <Moments />
        </section>

        <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <h2 className="text-h3 md:text-h2 font-bold leading-tight text-balance">Curious with our game play?</h2>
            <p className="text-b2 md:text-b1 text-primary-50/70">Check out our videos on YouTube!</p>
            <Button asChild size="lg" variant="outline">
              <Link href="/youtube">Go to YouTube</Link>
            </Button>
          </div>
          <iframe
            title="Datenshi gameplay video"
            src="https://www.youtube.com/embed/8snOfti9dsQ"
            loading="lazy"
            allowFullScreen
            className="w-full aspect-video rounded-2xl"
          />
        </section>
      </div>

      <section className="relative py-16 md:py-24">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          className="-z-10 opacity-10 object-cover"
        />
        <div className="max-w-7xl px-8 mx-auto flex flex-col items-center gap-6 text-center">
          <h2 className="text-h3 md:text-h2 font-bold leading-tight">Ready to Game On?</h2>
          <Button asChild size="lg">
            <Link href="/discord">
              <FaDiscord size={24} className="mr-3" />
              I&apos;m ready
            </Link>
          </Button>
        </div>
      </section>
    </main>
  );
}
