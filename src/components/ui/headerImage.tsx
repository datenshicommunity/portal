import Image from "@/components/ui/image";
import React from "react";

function HeaderImage({
  src = "https://raw.githubusercontent.com/datenshicommunity/assets/master/anggara/banner.png",
  className,
}: {
  src?: string;
  className?: string;
}) {
  return (
    <div className={`${className} h-[30rem] top-16 left-0 absolute w-full -z-10 not-prose`}>
      <Image
        alt="Background"
        src={src}
        width={1280}
        height={480}
        className="opacity-15 object-cover w-full h-full ignore"
      />
      <span className="bg-gradient-to-t from-background to-transparent z-10 absolute w-full h-full left-0 top-0" />
    </div>
  );
}

export default HeaderImage;
