import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import type { GetStaticProps } from "next";
import { FaDiscord } from "react-icons/fa6";
import Client from "@/components/home/client";
import FirstPlaces from "@/components/home/firstPlaces";
import Hero from "@/components/home/hero";
import Modes from "@/components/home/modes";
import News from "@/components/home/news";
import { Button } from "@/components/ui/button";
import Drift from "@/components/ui/drift";
import Finale from "@/components/ui/finale";
import type { PostSummary } from "@/lib/posts";
import { getPostSummaries, isOnDemand, REVALIDATE_SECONDS } from "@/lib/sanity";
import { getLatest, readAnswers, REGISTER, type ServerData } from "@/lib/server";
import answers from "@/data/server.json";

const PHOTOS = "https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home";

const ON_THE_SERVER = [
  { name: "Country and beatmap rankings", text: "See where you stand at home and on every single map." },
  { name: "Multiplayer", text: "Our client and osu! stable meet in the same rooms." },
  { name: "Spectating", text: "Watch other players live while they play." },
  { name: "Rank requests", text: "Ask us to rank a beatmap that has no leaderboard yet." },
];

const wrap = "mx-auto max-w-[1360px] px-6 md:px-14";

interface Props {
  posts: PostSummary[];
  server: ServerData;
}

export default function Home({ posts, server: atBuild }: Props) {
  const [server, setServer] = useState(atBuild);

  useEffect(() => {
    let left = false;
    getLatest().then(({ boards, firsts }) => {
      if (left) return;
      setServer((old) => ({
        ...old,
        boards: boards.length ? boards : old.boards,
        firsts: firsts.length ? firsts : old.firsts,
      }));
    });
    return () => {
      left = true;
    };
  }, []);

  return (
    <main className="overflow-x-clip">
      <Hero server={server} />

      <section className="relative py-20 md:py-28">
        <div className={wrap}>
          <h2 className="section-title">Pick a mode, climb its ladder</h2>
          <p className="lead">Every mode has its own leaderboards, and a Relax score never sits on the Vanilla one.</p>
        </div>
        <Modes boards={server.boards} />
        <dl className={`${wrap} mt-14 grid gap-x-10 gap-y-7 sm:grid-cols-2 lg:grid-cols-4`}>
          {ON_THE_SERVER.map((item) => (
            <div key={item.name}>
              <dt className="text-lg font-bold">{item.name}</dt>
              <dd className="mt-1 text-primary-50/75 text-pretty">{item.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      {server.firsts.length > 0 && (
        <section className="py-10 md:py-16">
          <div className={`${wrap} flex flex-wrap items-end justify-between gap-x-10`}>
            <h2 className="section-title">New first places</h2>
            <p className="lead">The latest scores that took number one on a beatmap.</p>
          </div>
          <FirstPlaces scores={server.firsts} />
        </section>
      )}

      <Client />

      <section className={`${wrap} grid items-center gap-x-[72px] gap-y-10 py-20 md:py-28 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]`}>
        <div className="relative md:pb-28">
          <Drift by={-40} className="md:w-[88%]">
            <figure>
              <Image
                src={`${PHOTOS}/CommunityImage-2.jpg`}
                alt="Datenshi players posing together in front of a mall"
                width={1600}
                height={900}
                sizes="(min-width: 1024px) 660px, 100vw"
                className="w-full rounded-[20px] ring-1 ring-white/15"
              />
              <figcaption className="mt-3 text-[15px] text-primary-50/75 md:max-w-[50%]">
                Meet &amp; Greet at Lippo Mall Kuta, Bali, November 2021
              </figcaption>
            </figure>
          </Drift>
          <Drift by={50} className="max-md:mt-7 md:absolute md:bottom-0 md:right-0 md:w-[48%]">
            <figure>
              <Image
                src={`${PHOTOS}/CommunityImage-1.jpg`}
                alt="Players around a table, one of them playing osu! on a laptop"
                width={1600}
                height={720}
                sizes="(min-width: 768px) 360px, 100vw"
                className="w-full rounded-[20px] md:ring-[6px] md:ring-background"
              />
              <figcaption className="mt-3 text-[15px] text-primary-50/75">Datenshi x TACHI MACHI</figcaption>
            </figure>
          </Drift>
        </div>
        <div>
          <h2 className="section-title">We also meet outside the game</h2>
          <p className="lead">
            Datenshi has run an osu! private server for Indonesian players since 2020, and everyone is welcome to join.
          </p>
          <Button asChild size="lg" variant="outline" className="mt-8">
            <Link href="/community">See the community</Link>
          </Button>
        </div>
      </section>

      <section className={`${wrap} py-16 md:pb-28`}>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <h2 className="section-title">News</h2>
          <Link href="/blog" className="text-lg font-bold text-primary-100 underline-offset-4 hover:underline">
            All posts
          </Link>
        </div>
        <News posts={posts} />
      </section>

      <Finale title="Bringing games to everyone’s life" text="Make an account, pick a map, and say hi on Discord.">
        <Button asChild size="lg">
          <a href={REGISTER}>Create an account</a>
        </Button>
        <Button asChild size="lg" variant="outline">
          <Link href="/discord">
            <FaDiscord size={22} />
            Join our Discord
          </Link>
        </Button>
      </Finale>
    </main>
  );
}

export const getStaticProps: GetStaticProps<Props> = async (context) => ({
  props: { posts: (await getPostSummaries(isOnDemand(context))).slice(0, 5), server: readAnswers(answers) },
  revalidate: REVALIDATE_SECONDS,
});
