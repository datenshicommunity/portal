import Link from "next/link";
import React from "react";
import Image from "@/components/ui/image";
import { FaGithub } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <nav className="bg-neutral-800 flex-justify-center">
      <div className="lg:px-10 xl:max-w-7xl xl:max-w-5xl 2xl:w-11/12 xl:mx-auto xl:px-0 h-full flex flex-col gap-32 py-10 pb-2 ">
        <div className="grid grid-cols-6 gap-6">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={120}
            height={120}
          />
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Community</h4>
            <Link href="https://osu.datenshi.pw" className="text-b2 hover:text-fuchsia-500">
              osu!
            </Link>
            <Link href="https://mc.datenshi.pw" className="text-b2 hover:text-fuchsia-500">
              Minecraft
            </Link>
            <Link href="https://docs.datenshi.pw" className="text-b2 hover:text-fuchsia-500">
              Documentation
            </Link>
            <Link href="/discord" className="text-b2 hover:text-fuchsia-500">
              Discord
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Blog</h4>
            <Link href="/blog?c=osu" className="text-b2 hover:text-fuchsia-500">
              osu!
            </Link>
            <Link href="/blog?c=minecraft" className="text-b2 hover:text-fuchsia-500">
              Minecraft
            </Link>
            <Link href="/blog?c=other" className="text-b2 hover:text-fuchsia-500">
              Events
            </Link>
            <Link href="/feed.xml" className="text-b2 hover:text-fuchsia-500">
              Feed
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Company</h4>
            <Link href="/about" className="text-b2 hover:text-fuchsia-500">
              About
            </Link>
            <Link href="/contact" className="text-b2 hover:text-fuchsia-500">
              Contact
            </Link>
            <Link href="/careers" className="text-b2 hover:text-fuchsia-500">
              Careers
            </Link>
            <Link href="/terms-of-service" className="text-b2 hover:text-fuchsia-500">
              Terms of Service
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Support us!</h4>
            <Link href="https://trakteer.id/datenshi" className="text-b2 hover:text-fuchsia-500">
              Trakteer
            </Link>
            <Link
              href="https://ko-fi.com/datenshicommunity"
              className="text-b2 hover:text-fuchsia-500"
            >
              Ko-fi
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Follow us!</h4>
            <div className="flex gap-2">
              <Link
                href="https://www.facebook.com/datenshigamesid"
                className="aspect-square w-8 fa6 hover:text-fuchsia-600"
              >
                <FaFacebook size={30} />
              </Link>
              <Link
                href="https://x.com/datenshi_org"
                className="aspect-square w-8 hover:text-fuchsia-600"
              >
                <FaXTwitter size={30} />
              </Link>
              <Link
                href="https://www.youtube.com/@datenshicommunity"
                className="aspect-square w-8 hover:text-fuchsia-600"
              >
                <FaYoutube size={30} />
              </Link>
              <Link
                href="https://github.com/datenshicommunity"
                className="aspect-square  w-8 hover:text-fuchsia-600"
              >
                <FaGithub size={30} />
              </Link>
            </div>
          </div>
        </div>
        <p className="text-center text-b1">© 2024 PT Datenshi Games Indonesia </p>
      </div>
    </nav>
  );
};

export default Footer;
