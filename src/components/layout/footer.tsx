import React from "react";

const Footer = () => {
  return (
    <nav className="bg-neutral-800">
      <div className="max-w-7xl mx-auto h-full flex flex-col gap-10 py-10">
        <div className="grid grid-cols-7 gap-8">
          <div className="aspect-square w-full bg-gray-500" />
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Community</h4>
            <p className="text-b2">osu-website</p>
            <p className="text-b2">mc-website</p>
            <p className="text-b2">Documentation</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Blogs</h4>
            <p className="text-b2">OSU!</p>
            <p className="text-b2">MC</p>
            <p className="text-b2">Events</p>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">About</h4>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Contact Us</h4>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Follow us</h4>
            <div className="flex gap-2">
              <div className="aspect-square bg-gray-500 w-8" />
              <div className="aspect-square bg-gray-500 w-8" />
              <div className="aspect-square bg-gray-500 w-8" />
              <div className="aspect-square bg-gray-500 w-8" />
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <h4 className="text-h4 font-bold">Support us</h4>
            <div className="flex gap-2">
              <div className="aspect-square bg-gray-500 w-8" />
              <div className="aspect-square bg-gray-500 w-8" />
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
