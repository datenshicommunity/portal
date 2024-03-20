import Image from "next/image";
import Link from "next/link";
import React from "react";

const Custom404: React.FC = () => {
  return (
    <div className="lg:py-28 md:px-48 flex items-stretch gap-20">
      <div className="flex flex-col gap-10">
        <div className="flex items-center gap-3 pl-3">
          <div className="h-6 w-6 bg-white rounded-full"></div>
          <h4 className="text-h4 font-bold">DATENSHI</h4>
        </div>
        <div className="">
          <h1 className="text-h1 font-bold">Poof! The page is gone</h1>
          <p className="text-b1 mt-4 lg:whitespace-nowrap">
            Seems like Yohane can&rsquo;t find the page you&rsquo;re looking
            for...
          </p>
        </div>
        <div className="">
          <h4 className="text-h4 font-bold">Some other pages to visit</h4>
          <Link href="" className="text-b2 block mt-4">
            Home
          </Link>
          <Link href="" className="text-b2 block mt-3">
            Community
          </Link>
          <Link href="blog" className="text-b2 block mt-3">
            Blog
          </Link>
          <Link href="" className="text-b2 block mt-3">
            About
          </Link>
        </div>
      </div>
      <div className="w-full">
        <Image
          src="/static/images/yohane-nyasar.gif"
          height={0}
          width={0}
          className="h-full w-auto"          
          alt="yohane nyasar"
          unoptimized
          priority
        />
      </div>
    </div>
  );
};

export default Custom404;
