import Link from "next/link";
import React from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { FaFacebook } from "react-icons/fa6";
import { FaXTwitter } from "react-icons/fa6";
import { FaYoutube } from "react-icons/fa6";
import kofii from "../../assets/icons/kofii.png"
import trakteer from "../../assets/icons/trakteer.png"


const Footer = () => {
  return (
    <nav className="bg-neutral-800">
      <div className="lg:px-10 xl:max-w-7xl 2xl:max-w-max 2xl:w-11/12 xl:mx-auto xl:px-0 h-full flex flex-col gap-40 py-10">
        <div className="grid grid-cols-7 gap-8">
          <Image
            alt="Logo"
            src="https://raw.githubusercontent.com/datenshicommunity/assets/master/logo.png"
            width={120}
            height={120}
          />
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Company</h4>
            <Link href="#" className="text-b2">About</Link>
            <Link href="#" className="text-b2">Contact</Link>
            <Link href="#" className="text-b2">Careers</Link>
            <Link href="#" className="text-b2">Terms of Service</Link>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Community</h4>
            <p className="text-b2">Osu!</p>
            <p className="text-b2">Minecraft</p>
            <p className="text-b2">Documentation</p>
            <p className="text-b2">Discord</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Blog</h4>
            <p className="text-b2">Osu!</p>
            <p className="text-b2">Minecraft</p>
            <p className="text-b2">Events</p>
            <p className="text-b2">Feed</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Follow us</h4>
            <div className="flex gap-2">
              <div className="aspect-square w-9 fa6">
              <FaFacebook size={30}/>
                </div>
              <div className="aspect-square w-9">
              <FaXTwitter size={30}/>
                </div>
              <div className="aspect-square w-9">
              <FaYoutube  size={30}/>
                </div>
              <div className="aspect-square  w-9">
                <FaGithub size={30} />
                </div>
                
              
            </div>
          </div>
          <div className="flex flex-col gap-2 lg:col-span-2 xl:col-span-1">
            <h4 className="text-h4 font-bold">Support us here!</h4>
            <div className="flex gap-2">
              <div className="aspect-square w-9">
              <Image src={trakteer} alt="Trakteer" width={30} height={30} />
                </div>
              <div className="aspect-square w-9">
              <Image src={kofii} alt="Kofii" width={30} height={30} />
                </div>
            </div>
          </div>
        </div>
        <p className="text-center text-b1">
          © 2024 PT Datenshi Games Indonesia{" "}
        </p>
      </div>
    </nav>
  );
};

export default Footer;
