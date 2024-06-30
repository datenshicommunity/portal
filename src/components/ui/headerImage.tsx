import Image from "next/image";
import React from "react";

function HeaderImage({
  src = "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png",
}: {
  src?: string;
}) {
  return (
    <div className="h-[30rem] top-16 left-0 absolute w-full -z-10 not-prose">
      <Image
        alt="Background"
        src={src}
        fill
        className="opacity-15 object-cover ignore"
        quality={50}
      />
      <span className="bg-gradient-to-t from-background to-transparent z-10 absolute w-full h-full left-0 top-0" />
    </div>
  );
}

export default HeaderImage;
