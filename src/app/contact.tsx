import Image from "next/image";
import Link from "next/link";
import React from "react";

const Customcontact: React.FC = () => {
  return (
    <div className="lg:py-28 lg:px-32 xl:px-48 2xl:px-96 grid grid-cols-12 gap-5 place-items-center">
      <div className="flex flex-col gap-10 2xl:gap-20 col-span-6">
        <div className="flex items-center gap-3 pl-3">
          <div className="h-6 w-6 bg-white rounded-full"></div>
          <h4 className="text-h4 font-bold 2xl:text-h2">Contact Us</h4>
        </div>
        <div className="">
          <p className="text-h3 xl:text-h1 2xl:text-[80px] font-bold">Have a question?</p>
          <p className="text-b2 xl:text-b1 2xl:text-[30px] mt-4">
            Reach us and we will get in touch with you as soon as possible.
          </p>
        </div>
      </div>
      <div className="w-full col-span-6">
        <Image
          src="/static/images/yohane-contact.png"
          height={0}
          width={0}
          className="w-full h-auto"          
          alt="yohane contact"
          unoptimized
          priority
        />
      </div>
    </div>
  );
};

export default Customcontact;
