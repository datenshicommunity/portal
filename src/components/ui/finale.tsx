import Image from "next/image";
import React from "react";
import Halo from "@/components/sky/halo";
import Mist from "@/components/sky/mist";
import Moon from "@/components/sky/moon";
import styles from "./finale.module.css";

/** Last scene of a page: Yohane with her arms spread like wings, coming out of the clouds in front of the moon. */
export default function Finale({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className={styles.finale}>
      <div className={styles.beams} aria-hidden>
        <i />
        <i />
        <i />
        <i />
      </div>
      <div className={styles.scene} aria-hidden>
        <div className={styles.moon}>
          <Moon />
        </div>
        <div className={styles.girl}>
          <div className={styles.glow}>
            <Image src="/static/images/home/yohane-sky.webp" alt="" width={1700} height={1121} unoptimized />
          </div>
          <Halo className={styles.halo} />
        </div>
      </div>
      <Mist className={styles.mist} />
      <div className={styles.copy}>
        <h2 className="section-title">{title}</h2>
        <p className="lead">{text}</p>
        <div className="mt-8 flex flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
