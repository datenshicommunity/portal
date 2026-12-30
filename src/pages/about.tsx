import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "@/components/ui/button";
import PageHero from "@/components/ui/pageHero";

export default function About() {
  return (
    <main>
      <PageHero title="About Datenshi" subtitle="Bringing games to everyone’s life." art="angel" />

      <div className="relative mx-auto flex max-w-[1360px] flex-col gap-20 px-6 py-16 md:gap-28 md:px-14 md:py-24">
        <section className="grid items-center gap-x-12 gap-y-8 lg:grid-cols-2">
          <div className="flex max-w-prose flex-col gap-4 text-lg text-primary-50/80">
            <h2 className="text-3xl font-extrabold leading-tight text-primary-50 md:text-[40px]">Who we are</h2>
            <p>
              PT Datenshi Games Indonesia runs a private osu! server with over 3000 registered users, and still growing.
              We plan to expand to more games in the future.
            </p>
            <p>
              We also ran a Datenshi Minecraft server, closed on September 3, 2025, and Datenshi Ragnarok, closed on
              October 30, 2025.
            </p>
          </div>
          <Image
            alt="Many cursors of players following the same slider in osu!"
            src="https://imgassets.datenshi.pw/158611068_569834543934365_8324020022516229099_n.jpg"
            width={1593}
            height={896}
            sizes="(min-width: 1024px) 600px, 100vw"
            className="h-auto w-full rounded-2xl border border-white/10"
          />
        </section>

        <section className="grid gap-x-12 gap-y-10 border-t border-white/10 pt-12 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-extrabold">Our goal</h2>
            <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
              Gaming is more than a hobby. It brings people together. We want to give players a reliable place to play and to
              connect with each other, wherever they are in the world.
            </p>
          </div>
          <div>
            <h2 className="text-2xl font-extrabold">Our commitment</h2>
            <p className="mt-3 max-w-prose text-lg text-primary-50/80 text-pretty">
              We keep improving our services so that playing on Datenshi stays a good experience.
            </p>
            <Button asChild size="lg" className="mt-8">
              <Link href="/play">Play with us</Link>
            </Button>
          </div>
        </section>
      </div>
    </main>
  );
}
