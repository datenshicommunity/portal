import { Button } from "@/components/ui/button";
import Image from "@/components/ui/image";
import CardBenefit from "@/components/ui/cardBenefit";
import SectionHeading from "@/components/ui/sectionHeading";
import { MdOutlineEmojiEvents, MdOutlineGroup, MdOutlineSportsEsports } from "react-icons/md";
import { FaDiscord } from "react-icons/fa6";
import BlogLists from "@/components/layout/blog/blogLists";
import Posts from "@/lib/MDXfm.json";
import Link from "next/link";
import HeaderImage from "@/components/ui/headerImage";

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

export default function Home() {
  return (
    <main>
      <section className="relative h-[calc(100svh-4rem)] min-h-[34rem] max-h-[52rem]">
        <HeaderImage className="!top-0" />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-5 relative z-10 text-center">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={160}
            height={160}
          />
          <h1 className="max-w-4xl text-h2 md:text-h0 font-bold leading-tight text-balance">
            Bringing Games to Everyone’s Life
          </h1>
          <p className="max-w-xl text-b2 md:text-b1 text-primary-50/80 text-balance">
            An osu! private server with Vanilla, Relax and ScoreV2 leaderboards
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
          <Button asChild size="lg">
            <Link href="/play">How to join</Link>
          </Button>
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-6 md:px-8 mx-auto grid grid-cols-1 items-center gap-8 py-16 md:grid-cols-2 md:gap-16">
          <div className="flex flex-col gap-4 items-center text-center md:items-start md:text-left">
            <h2 className="text-h3 md:text-h2 font-bold leading-tight text-balance">Explore the Community</h2>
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
          <SectionHeading title="Check out our news update!" subtitle="Don’t miss the beat and our news!" />
          {/* One wrapper, so the list's own helpers do not each add a flex gap */}
          <div className="w-full">
            <BlogLists
              posts={Posts}
              firstColumn={3}
              limit={3}
              infiniteScroll={false}
              showTag={true}
              showFilter={false}
            />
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
          objectFit="cover"
          className="-z-10 opacity-10"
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
