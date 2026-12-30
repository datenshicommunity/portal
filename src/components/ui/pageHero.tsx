import Image from "next/image";
import React from "react";
import Halo from "@/components/sky/halo";
import Mist from "@/components/sky/mist";
import Moon from "@/components/sky/moon";
import { cn } from "@/lib/uiUtils";
import styles from "./pageHero.module.css";

const ART = {
  yohane: { src: "/static/images/home/yohane.webp", width: 894, height: 1095 },
  angel: { src: "/static/images/home/angel.webp", width: 1100, height: 946 },
};

/** Opening of the inner pages: the title on the night sky, with a character in front of the moon from `lg` up. */
export default function PageHero({
  title,
  subtitle,
  art,
  alone = false,
  children,
}: {
  title: string;
  subtitle?: string;
  art?: keyof typeof ART;
  /** For pages without other content: smaller screens get the character too, below the text. */
  alone?: boolean;
  children?: React.ReactNode;
}) {
  return (
    <div className={cn(styles.hero, art && styles.tall, alone && styles.alone)}>
      {art && (
        <div className={styles.scene} aria-hidden>
          <div className={styles.moon}>
            <Moon />
          </div>
          <div className={styles[art]}>
            <Image {...ART[art]} alt="" priority unoptimized />
            <Halo className={styles.halo} />
          </div>
        </div>
      )}
      <Mist className={styles.mist} />
      <header className="relative mx-auto flex w-full max-w-[1360px] flex-col items-start justify-center px-6 md:px-14">
        <h1 className="text-[42px] font-extrabold leading-[1.04] tracking-[-0.022em] text-balance md:text-[68px]">{title}</h1>
        {subtitle && <p className="lead lg:max-w-[28em]">{subtitle}</p>}
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </header>
    </div>
  );
}
