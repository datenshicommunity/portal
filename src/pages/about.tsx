import React from "react";
import Link from "next/link";
import Image from "@/components/ui/image";
import PageHero from "@/components/ui/pageHero";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <main>
      <PageHero title="About Datenshi" />

      <div className="max-w-5xl mx-auto px-6 md:px-8 pb-16 md:pb-24 flex flex-col gap-16">
        <section className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-12">
          <div className="flex flex-col gap-4 text-b2 md:text-b1 text-primary-50/80">
            <h2 className="text-h3 font-bold text-primary-50">Who we are</h2>
            <p>
              PT Datenshi Games Indonesia runs a private osu! server with over 2000 registered users, and still growing.
              We plan to expand to more games in the future.
            </p>
            <p>
              We also ran a Datenshi Minecraft server, closed on September 3, 2025, and Datenshi Ragnarok, closed on
              October 30, 2025.
            </p>
          </div>
          <Image
            alt="Datenshi community"
            src="https://imgassets.datenshi.pw/158611068_569834543934365_8324020022516229099_n.jpg"
            width={600}
            height={360}
            className="w-full h-auto aspect-[5/3] object-cover rounded-2xl"
          />
        </section>

        <section className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6">
          <div className="rounded-2xl bg-card p-6 md:p-8">
            <h2 className="text-h4 font-bold mb-3">Our goal</h2>
            <p className="text-b2 text-primary-50/80">
              Gaming is more than a hobby. It brings people together. We want to give players a reliable place to play and to connect with each other, wherever they are in the world.
            </p>
          </div>
          <div className="rounded-2xl bg-card p-6 md:p-8">
            <h2 className="text-h4 font-bold mb-3">Our commitment</h2>
            <p className="text-b2 text-primary-50/80">
              We keep improving our services so that playing on Datenshi stays a good experience.
            </p>
          </div>
        </section>

        <section className="flex flex-col items-center gap-6 text-center">
          <p className="max-w-2xl text-b2 md:text-b1 text-primary-50/80">Want to play with us? Join the community today.</p>
          <Button asChild size="lg">
            <Link href="/play">Play now</Link>
          </Button>
        </section>
      </div>
    </main>
  );
}
