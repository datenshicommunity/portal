"use client";
import Link from "next/link";
import React, { useRef, useState, useEffect } from "react";
import SpotlightSearch from "../blocks/searchModal";
import { MdOutlineSearch, MdMenu, MdClose } from "react-icons/md";
import Image from "@/components/ui/image";

const Navbar = () => {
  const [isOpenModalSearch, setIsOpenModalSearch] = useState<boolean>(false);
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const handleClickOutside = (event: MouseEvent) => {
    if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
      setIsMenuOpen(false);
    }
  };

  useEffect(() => {
    if (isMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isMenuOpen]);

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <div className="bg-primary-500 h-16 sticky top-0 left-0 z-[50]">
      <SpotlightSearch isOpen={isOpenModalSearch} handleClose={() => setIsOpenModalSearch(false)} />
      <div className="w-screen md:max-w-7xl mx-auto px-4 flex items-center h-full">
        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          <button onClick={toggleMenu} className="text-white focus:outline-none">
            <MdMenu size={24} />
          </button>
        </div>

        {/* Logo */}
        <div className="flex grow md:grow-0 items-center justify-center">
          <Link href="/" className="px-4 h-10 grid grid-flow-col place-items-center gap-2">
            <Image
              alt="Logo"
              src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
              width={32}
              height={32}
            />
            <span className="text-h4 font-bold">DATENSHI</span>
          </Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex gap-2 mx-12 items-center h-full">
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

        {/* Mobile Menu */}
        <div
          ref={menuRef}
          className={`fixed top-0 left-0 h-full w-64 bg-background transform ${
            isMenuOpen ? "translate-x-0" : "-translate-x-full"
          } transition-transform duration-300 ease-in-out md:hidden z-40`}
        >
          <div className="flex flex-col items-start p-4">
            <div className="md:hidden flex items-center mb-8">
              <button onClick={toggleMenu} className="text-white focus:outline-none">
                <MdClose size={24} />
              </button>
            </div>
            <Link href="/" onClick={closeMenu} className="hover:bg-white/25 w-full py-2 text-left">
              Home
            </Link>
            <Link
              href="/community"
              onClick={closeMenu}
              className="hover:bg-white/25 w-full py-2 text-left"
            >
              Community
            </Link>
            <Link
              href="/blog"
              onClick={closeMenu}
              className="hover:bg-white/25 w-full py-2 text-left"
            >
              Blog
            </Link>
            <Link
              href="/about"
              onClick={closeMenu}
              className="hover:bg-white/25 w-full py-2 text-left"
            >
              About
            </Link>
          </div>
        </div>

        <div
          className="max-md:hidden flex gap-1 items-center w-[300px] h-10 bg-white/25 hover:bg-white/40 rounded-full px-4 transition-colors duration-300 cursor-pointer ml-auto"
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
