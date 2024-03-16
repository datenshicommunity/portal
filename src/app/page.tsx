import Card from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default async function Home() {
  return (
    <main className="">
      <section className="h-[40rem] bg-gray-800">
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-center items-center gap-4">
          <div className="aspect-square w-[10rem] bg-gray-500" />
          <h1 className="text-h0 font-bold whitespace-nowrap leading-tight">
            Bringing Games to Everyone’s Life
          </h1>
          <p className="text-b1">
            Indonesian gaming community for a wonderful gaming experience{" "}
          </p>
          <Button size="lg">Join our discord</Button>
        </div>
      </section>
      <section className="bg-neutral-900">
        <div className="max-w-7xl mx-auto h-full flex flex-col items-center gap-8 py-16">
          <h1 className="text-h1 font-bold">
            Community for a better experience
          </h1>
          <div className="grid grid-cols-3 gap-4 w-full">
            <div className="bg-gray-500 h-[16rem]" />
            <div className="bg-gray-500 h-[16rem]" />
            <div className="bg-gray-500 h-[16rem]" />
          </div>
        </div>
      </section>
      <section className="bg-neutral-900">
        <div className="max-w-7xl mx-auto h-full grid grid-cols-2 items-center gap-8 py-16">
          <div className="flex flex-col gap-2 justify-center items-center">
            <h1 className="text-h1 font-bold">Explore the Community</h1>
            <p className="text-b1 text-center">
              Wondering about the community? Check out our activities to know us
              better!
            </p>
            <Button size="lg" className="mt-4">
              Explore Community
            </Button>
          </div>
          <div className="bg-gray-500 aspect-square w-full" />
        </div>
      </section>
      <section className="bg-neutral-900">
        <div className="max-w-7xl mx-auto h-full flex flex-col items-center gap-8 py-16">
          <div className="flex flex-col items-center">
            <h1 className="text-h1 font-bold">Check out our news update!</h1>
            <p className="text-b1">Don’t miss the beat and our news!</p>
          </div>
          <div className="flex gap-2">
            <Button>OSU!</Button>
            <Button>Events</Button>
            <Button>Blogs</Button>
          </div>
          <div className="grid grid-cols-3 gap-4 w-full">
            {/* <div className="bg-gray-500 h-[30rem]" />
            <div className="bg-gray-500 h-[30rem]" />
            <div className="bg-gray-500 h-[30rem]" /> */}
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard","knockout","polls"]}
              />
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard","knockout","polls"]}
              />
            <Card
              date={new Date()}
              title="Datenshi 2nd Anniversary Map Voting"
              description="2nd Anniversary Event"
              tags={["anniversary", "osu", "standard","knockout","polls"]}
              />
          </div>
          <Button size="lg">See more posts</Button>
        </div>
      </section>
      <section className="h-[20rem] bg-gray-800">
        <div className="max-w-7xl mx-auto h-full flex flex-col justify-center items-center gap-6">
          <h1 className="text-h1 font-bold whitespace-nowrap leading-tight">
            Join the fun with Datenshi!
          </h1>
          <Button size="lg">I&apos;m ready</Button>
        </div>
      </section>
    </main>
  );
}
