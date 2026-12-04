import Link from "next/link";
import React from "react";
import Image from "@/components/ui/image";
import { FaGithub } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";

const Footer = () => {
  return (
    <nav className="bg-background flex-justify-center">
      <div className="max-w-7xl w-11/12 h-full flex flex-col pt-10 px-8 pb-2 gap-12 md:px-10 md:mx-auto md:gap-16">
        <div className="flex flex-col gap-2 md:hidden">
          <div className="flex gap-5">
            <Link
              href="https://www.facebook.com/datenshigamesid"
              className="aspect-square fa6 hover:text-fuchsia-600"
            >
              <FaFacebook size={32} />
            </Link>
            <Link
              href="https://x.com/datenshi_org"
              className="aspect-square hover:text-fuchsia-600"
            >
              <FaXTwitter size={32} />
            </Link>
            <Link
              href="https://www.youtube.com/@datenshicommunity"
              className="aspect-square hover:text-fuchsia-600"
            >
              <FaYoutube size={32} />
            </Link>
            <Link
              href="https://github.com/datenshicommunity"
              className="aspect-square hover:text-fuchsia-600"
            >
              <FaGithub size={32} />
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-10 md:grid-cols-6 md:gap-6">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={120}
            height={120}
            className="hidden md:block"
          />
          <div className="flex flex-col gap-2">
            <h4 className="text-b1 font-bold">Community</h4>
            <Link href="https://osu.datenshi.pw" className="text-b2 hover:text-fuchsia-500">
              osu!
            </Link>
            <Link href="https://docs.datenshi.pw" className="text-b2 hover:text-fuchsia-500">
              Documentation
            </Link>
            <Link href="/play" className="text-b2 hover:text-fuchsia-500">
              How to Play
            </Link>
            <Link href="/discord" className="text-b2 hover:text-fuchsia-500">
              Discord
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-b1 font-bold">Blog</h4>
            <Link href="/blog?tag=osu" className="text-b2 hover:text-fuchsia-500">
              osu!
            </Link>
            <Link href="/blog?tag=events" className="text-b2 hover:text-fuchsia-500">
              Events
            </Link>
            <Link href="/feed.xml" className="text-b2 hover:text-fuchsia-500">
              Feed
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-b1 font-bold">Company</h4>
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
            <Link href="/privacy-policy" className="text-b2 hover:text-fuchsia-500">
              Privacy Policy
            </Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-b1 font-bold">Support us!</h4>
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
          <div className="flex-col gap-2 hidden md:flex">
            <h4 className="text-b1 font-bold">Follow us!</h4>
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
        <p className="text-center text-b2 text-neutral-mid" suppressHydrationWarning>
          © 2020 - {new Date().getFullYear()} PT Datenshi Games Indonesia
        </p>
      </div>
    </nav>
  );
};

export default Footer;
