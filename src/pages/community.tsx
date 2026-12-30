import Image from "next/image";
import Link from "next/link";
import React from "react";
import { FaDiscord, FaYoutube } from "react-icons/fa6";
import { Button } from "@/components/ui/button";
import Finale from "@/components/ui/finale";
import { Ladder, Rung } from "@/components/ui/ladder";
import PageHero from "@/components/ui/pageHero";

const ASSETS = "https://raw.githubusercontent.com/datenshicommunity/assets/master";

const moments = [
  {
    src: `${ASSETS}/portal-assets/home/CommunityImage-2.jpg`,
    height: 900,
    alt: "Datenshi players posing together in front of a mall",
    title: "Datenshi Meet & Greet, Bali",
    text: "A small gathering of osu! players from Bali and Datenshi at Lippo Mall Kuta in November 2021. We had a lot of fun!",
  },
  {
    src: `${ASSETS}/portal-assets/home/CommunityImage-1.jpg`,
    height: 720,
    alt: "Players around a table, one of them playing osu! on a laptop",
    title: "Datenshi x TACHI MACHI",
    text: "osu! Community Surabaya introducing osu! and our server at the TACHI MACHI event by @historia.id and @clairetravelingproject.",
  },
];

// One entry per server, so a new game only needs another entry.
const servers = [
  { name: "osu!", logo: `${ASSETS}/logo.png?v=2`, launched: "April 12, 2020", text: "Our osu! private server, and the heart of the community." },
  { name: "Minecraft", logo: `${ASSETS}/datenshi-minecraft-500.png`, launched: "April 27, 2021", closed: "September 3, 2025", text: "Our Minecraft server." },
  { name: "Ragnarok", logo: `${ASSETS}/Ragnarok_Logo.png`, launched: "October 1, 2024", closed: "October 30, 2025", text: "Our Ragnarok Online server." },
];

export default function Community() {
  return (
    <main className="overflow-x-clip">
      <PageHero title="Inside Datenshi" subtitle="The people, the meetups, and every server we have run.">
        <Button asChild size="lg">
          <Link href="/discord">
            <FaDiscord size={22} />
            Join our Discord
          </Link>
        </Button>
      </PageHero>

      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-24 px-6 py-16 md:gap-32 md:px-14 md:py-24">
        <section>
          <h2 className="section-title">Moments in Datenshi</h2>
          <div className="mt-10 grid items-start gap-x-8 gap-y-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
            {moments.map((moment, i) => (
              <figure key={moment.title} className={i ? "lg:mt-28" : ""}>
                <Image
                  src={moment.src}
                  alt={moment.alt}
                  width={1600}
                  height={moment.height}
                  sizes="(min-width: 1024px) 720px, 100vw"
                  className="w-full rounded-2xl"
                />
                <figcaption className="mt-4">
                  <h3 className="text-xl font-extrabold">{moment.title}</h3>
                  <p className="mt-1 max-w-prose text-primary-50/80">{moment.text}</p>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section>
          <h2 className="section-title">Every server we have run</h2>
          <Ladder className="mt-10">
            <div className="flex flex-col gap-12 md:gap-16 md:py-4">
              {servers.map((server) => (
                <Rung key={server.name}>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-4 sm:gap-x-8">
                    <Image src={server.logo} alt="" width={96} height={96} className="size-16 shrink-0 object-contain sm:size-24" />
                    <div className="min-w-0 flex-1 sm:basis-64">
                      <h3 className="text-2xl font-extrabold">{server.name}</h3>
                      <p className="mt-1 text-primary-50/80">{server.text}</p>
                      <p className="mt-1 text-sm text-primary-50/70">
                        {server.closed ? `${server.launched} to ${server.closed}, now closed` : `Open since ${server.launched}`}
                      </p>
                    </div>
                    {!server.closed && (
                      <Button asChild size="lg" className="max-sm:w-full">
                        <Link href="/play">How to join</Link>
                      </Button>
                    )}
                  </div>
                </Rung>
              ))}
              <Rung>
                <p className="py-2 text-lg text-primary-50/70">More games may join Datenshi.</p>
              </Rung>
            </div>
          </Ladder>
        </section>

        <section className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)]">
          <div className="flex flex-col items-start">
            <h2 className="section-title">See us play</h2>
            <p className="mt-4 text-lg text-primary-50/80 text-pretty">Our videos are on YouTube.</p>
            <Button asChild size="lg" variant="outline" className="mt-6">
              <Link href="/youtube">
                <FaYoutube size={22} />
                Go to YouTube
              </Link>
            </Button>
          </div>
          <iframe
            title="Datenshi gameplay video"
            src="https://www.youtube.com/embed/8snOfti9dsQ"
            loading="lazy"
            allowFullScreen
            className="aspect-video w-full rounded-2xl border border-white/10"
          />
        </section>
      </div>

      <Finale title="Ready to Game On?" text="Everything starts on Discord: events, help, and people to play with.">
        <Button asChild size="lg">
          <Link href="/discord">
            <FaDiscord size={22} />
            Join our Discord
          </Link>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/play">How to play</Link>
        </Button>
      </Finale>
    </main>
  );
}
