import Image from "@/components/ui/image";
import Link from "next/link";
import React from "react";

const Custom404: React.FC = () => {
  return (
    <main className="px-8 py-16 grid grid-cols-1 gap-5 place-items-center md:grid-cols-2 lg:py-28 lg:px-32 xl:px-48 2xl:px-96">
      <div className="flex flex-col gap-10 2xl:gap-20">
        <div className="items-center gap-3 pl-3 hidden md:flex">
          <div className="h-6 w-6 bg-white rounded-full"></div>
          <h4 className="text-h4 font-bold 2xl:text-h2">DATENSHI</h4>
        </div>
        <div>
          <p className="text-h3 xl:text-h1 2xl:text-[80px] font-bold">Poof! The page is gone</p>
          <p className="text-b2 xl:text-b1 2xl:text-[30px] mt-4">
            Seems like Yohane can&rsquo;t find the page you&rsquo;re looking for...
          </p>
        </div>
        <div className="hidden md:block">
          <h4 className="text-h4 2xl:text-[30px] font-bold">Some other pages to visit</h4>
          <Link href="" className="text-b2 2xl:text-[25px] block mt-4">
            Home
          </Link>
          <Link href="" className="text-b2 2xl:text-[25px] block mt-3">
            Community
          </Link>
          <Link href="blog" className="text-b2 2xl:text-[25px] block mt-3">
            Blog
          </Link>
          <Link href="" className="text-b2 2xl:text-[25px] block mt-3">
            About
          </Link>
        </div>
      </div>
      <div className="w-full">
        <Image
          src="/static/images/yohane-nyasar.gif"
          height={0}
          width={0}
          className="w-full h-auto"
          alt="yohane nyasar"
          unoptimized
          priority
        />
      </div>
    </main>
  );
};

export default Custom404;
