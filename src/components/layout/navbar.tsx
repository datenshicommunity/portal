"use client";
import Link from "next/link";
import React, { useState } from "react";
import SpotlightSearch from "./searchModal";
import { MdOutlineSearch } from "react-icons/md";
import Image from "next/image";

const Navbar = () => {
  const [isOpenModalSearch, setIsOpenModalSearch] = useState<boolean>(false);
  return (
    <div className="bg-primary-500 h-16 sticky top-0 left-0 z-[50]">
      <SpotlightSearch
        isOpen={isOpenModalSearch}
        handleClose={() => setIsOpenModalSearch(false)}
      />
      <div className="w-screen md:max-w-7xl mx-auto px-8 flex justify-between items-center h-full">
        <div className="hidden md:flex gap-2 items-center h-full">
          <Link
            href="/"
            className="px-4 h-10 grid grid-flow-col place-items-center gap-2"
          >
            <Image
              alt="Logo"
              src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
              width={32}
              height={32}
            />
            <span className='text-h4 font-bold'>DATENSHI</span>
          </Link>
          <Link
            href="/"
            className="hover:bg-white/25 rounded-full px-4 h-10 grid place-items-center transition-colors"
          >
            Home
          </Link>
          <Link
            href="/community"
            className="hover:bg-white/25 px-4 rounded-full h-10 grid place-items-center transition-colors"
          >
            Community
          </Link>
          <Link
            href="/blog"
            className="hover:bg-white/25 px-4 rounded-full h-10 grid place-items-center transition-colors"
          >
            Blog
          </Link>
          <Link
            href="/about"
            className="hover:bg-white/25 px-4 rounded-full h-10 grid place-items-center transition-colors"
          >
            About
          </Link>
        </div>
        <div
          className="max-md:hidden flex gap-1 items-center w-[300px] h-10 bg-white/25 hover:bg-white/40 rounded-full px-4 transition-colors duration-300 cursor-pointer"
          onClick={() => setIsOpenModalSearch(true)}
        >
          <MdOutlineSearch size={24} />
          <div className="italic flex items-center text-sm w-full">
            Search keywords or #hashtags
          </div>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
