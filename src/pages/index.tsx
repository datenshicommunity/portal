import { Button } from "@/components/ui/button";
import Image from "next/image";
import CardBenefit from "@/components/ui/cardBenefit";
import SectionHeading from "@/components/ui/sectionHeading";
import { MdOutlineEmojiEvents, MdOutlineGroup, MdOutlineSportsEsports } from "react-icons/md";
import { FaDiscord } from "react-icons/fa6";
import BlogLists from "@/components/layout/blog/blogLists";
import Link from "next/link";
import HeaderImage from "@/components/ui/headerImage";
import type { GetStaticProps } from "next";
import { getPostSummaries, isOnDemand, REVALIDATE_SECONDS } from "@/lib/sanity";
import type { PostSummary } from "@/lib/posts";

const pillars = [
  {
    icon: <MdOutlineSportsEsports size={32} />,
    title: "Game on",
    text: "Enjoy your game with Datenshi",
    points: ["Vanilla, Relax and ScoreV2", "Free osu!direct downloads"],
  },
  {
    icon: <MdOutlineGroup size={32} />,
    title: "Befriend",
    text: "Make friends through the community",
    points: ["Multiplayer rooms", "Spectate other players"],
  },
  {
    icon: <MdOutlineEmojiEvents size={32} />,
    title: "Compete",
    text: "Join and compete in the events!",
    points: ["Global, country and beatmap rankings", "Request beatmaps to be ranked"],
  },
];

const joinSteps = [
  <>
    Register a free account on{" "}
    <a href="https://osu.datenshi.pw/register" className="underline">
      osu.datenshi.pw
    </a>{" "}
    and verify your email.
  </>,
  <>
    Install the{" "}
    <a href="https://osu.datenshi.pw/download" className="underline">
      Datenshi client
    </a>
    , or add <code className="whitespace-nowrap">-devserver datenshi.pw</code> to the Target box of your osu! stable shortcut.
  </>,
  <>Open the client, or osu! from that shortcut, and log in with your Datenshi account.</>,
];

export default function Home({ posts }: { posts: PostSummary[] }) {
  return (
    <main>
      <section className="relative h-[calc(100svh-4rem)] min-h-[34rem] max-h-[52rem]">
        <HeaderImage className="!top-0" />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-5 relative z-10 text-center">
          <Image
            alt="Datenshi logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png?v=2"
            width={160}
            height={160}
            priority
          />
          <p className="text-b2 md:text-b1 font-bold uppercase tracking-wider text-primary-200">
            Bringing games to everyone’s life
          </p>
          <h1 className="max-w-4xl text-h2 md:text-h0 font-bold leading-tight text-balance">
            The osu! private server from Indonesia
          </h1>
          <p className="max-w-xl text-b2 md:text-b1 text-primary-50/80 text-balance">
            Vanilla, Relax and ScoreV2 leaderboards for osu!standard, taiko, catch and mania. Free
            to play, on our own client or on osu! stable.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button asChild size="lg">
              <Link href="/play">Play now</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/discord">Join our Discord</Link>
            </Button>
          </div>
        </div>
      </section>
      <section>
        <div className="relative max-w-7xl px-6 md:px-8 mx-auto flex flex-col items-center gap-10 py-16 md:py-24">
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section2-l.png"
            width={240}
            height={280}
            className="hidden 2xl:block absolute -left-40 -top-4 pointer-events-none"
          />
          <Image
            alt=""
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/float-section2-r.png"
            width={240}
            height={280}
            className="hidden 2xl:block absolute -right-28 -top-4 pointer-events-none"
          />
          <SectionHeading title="Community for a better experience" />
          <div className="grid grid-cols-1 gap-4 w-full md:grid-cols-3 md:gap-6">
            {pillars.map((pillar) => (
              <CardBenefit key={pillar.title} {...pillar} />
            ))}
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-3xl px-6 md:px-8 mx-auto flex flex-col items-center gap-8 py-16">
          <SectionHeading
            title="Play osu! on Datenshi"
            subtitle="Datenshi has run an osu! private server for Indonesian players since 2020, and everyone is welcome to join."
          />
          <p className="text-b2 md:text-b1 text-primary-50/80 text-center">
            Get our own client for Windows and Linux, or keep osu! stable and connect it to our server
            with one launch flag. Your account and scores are the same in both.
          </p>
          <ol className="flex flex-col gap-4 w-full">
            {joinSteps.map((step, i) => (
              <li key={i} className="flex items-center gap-4 bg-card rounded-2xl p-5">
                <span className="grid place-items-center shrink-0 size-10 rounded-full bg-primary-500 font-bold">
                  {i + 1}
                </span>
                <p className="text-b2 text-primary-50/80">{step}</p>
              </li>
            ))}
          </ol>
          <Button asChild size="lg" variant="outline">
            <Link href="/play">Full guide and FAQ</Link>
          </Button>
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-6 md:px-8 mx-auto grid grid-cols-1 items-center gap-8 py-16 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <h2 className="text-h3 md:text-h2 font-bold leading-tight text-balance">
              Explore the Community
            </h2>
            <p className="max-w-md text-b2 md:text-b1 text-primary-50/70">
              Wondering about the community? Check out our activities to know us better!
            </p>
            <Button asChild size="lg" variant="outline">
              <Link href="/community">See the community</Link>
            </Button>
          </div>
          <Image
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/community.png"
            alt=""
            className="mx-auto w-full max-w-md h-auto"
            width={500}
            height={500}
          />
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-6 md:px-8 mx-auto flex flex-col items-center gap-8 py-16 md:py-24">
          <SectionHeading
            title="Check out our news update!"
            subtitle="Don’t miss the beat and our news!"
          />
          {/* One wrapper, so the list's own helpers do not each add a flex gap */}
          <div className="w-full">
            <BlogLists posts={posts} firstColumn={3} limit={3} showTag={true} showFilter={false} />
          </div>
          <Button asChild size="lg" variant="outline">
            <Link href={`/blog`}>See more posts</Link>
          </Button>
        </div>
      </section>
      <section className="relative py-16 md:py-24">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          className="-z-10 opacity-10 object-cover"
        />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6">
          <h2 className="text-h3 md:text-h2 font-bold leading-tight text-center text-balance">
            Join the fun with Datenshi!
          </h2>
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

export const getStaticProps: GetStaticProps<{ posts: PostSummary[] }> = async (context) => ({
  props: { posts: (await getPostSummaries(isOnDemand(context))).slice(0, 3) },
  revalidate: REVALIDATE_SECONDS,
});
