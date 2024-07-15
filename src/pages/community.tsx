import { Button } from "@/components/ui/button";
import Image from "next/image";
import CardBenefit from "@/components/ui/cardBenefit";
import { MdOutlineSportsEsports } from "react-icons/md";
import { HiOutlineDotsHorizontal } from "react-icons/hi";
import BlogLists from "@/components/layout/blog/blogLists";
import Posts from "@/lib/MDXfm.json"
import Link from "next/link";
import { FaDiscord } from "react-icons/fa";

export default function Community() {
  return (
    <main>
      <section className="h-[40rem] relative">
        <Image
          alt="Background"
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png"
          fill
          className="opacity-15 object-cover"
          quality={50}
        />
        <span className="bg-gradient-to-t from-background to-transparent z-10 absolute w-full h-full left-0 top-0" />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-5 relative z-10">
          <h1 className="text-h0 font-bold whitespace-nowrap leading-tight">
            Inside Datenshi
          </h1>
          <p className="text-b1">
            Discover what is inside our community!{" "}
          </p>
          <a href="/discord"><Button size="lg">Discover Datenshi</Button></a>
        </div>
      </section>
      <section>
        <div className="relative max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16">
          
          <div className="grid grid-cols-3 gap-4 w-full">
            <CardBenefit>
              
              <h1 className="text-h2 font-bold leading-none">Main Community</h1>
              
            </CardBenefit>
            <CardBenefit>
              <h1 className="text-h2 font-bold leading-none">Sub-Community</h1>
            </CardBenefit>
            <CardBenefit>
              <h1 className="text-h2 font-bold leading-none">Coming Soon</h1>
              <MdOutlineSportsEsports size={72} />
              <HiOutlineDotsHorizontal size={72} />
            </CardBenefit>
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col items-center gap-8 py-16">
          <div className="flex flex-col items-center">
            <h1 className="text-h1 font-bold">Moments in Datenshi</h1>
          </div>
        </div>
      </section>
      <section className="relative h-[20rem]">
        <Image
          src="https://raw.githubusercontent.com/datenshicommunity/assets/master/portal-assets/home/bg-section5.png"
          alt=""
          fill
          objectFit="cover"
          className="-z-10 opacity-10"
        />
        <div className="max-w-7xl px-8 mx-auto h-full flex flex-col justify-center items-center gap-6">
          <h1 className="text-h1 font-bold whitespace-nowrap leading-tight">
            Ready to Game On?
          </h1>
          <a href="/discord">
          <Button size="lg">
          <FaDiscord size={20} className="mr-2"/>
          I&apos;m ready
          </Button>
          </a>
        </div>
      </section>
    </main>
  );
}
