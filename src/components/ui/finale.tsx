import Image from "next/image";
import React from "react";
import Halo from "@/components/sky/halo";
import Mist from "@/components/sky/mist";
import Moon from "@/components/sky/moon";
import styles from "./finale.module.css";

/** Last scene of a page: the fallen angel as a shadow in front of the moon, standing in the clouds. */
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
        <div className={styles.angel}>
          <Image src="/static/images/home/angel.webp" alt="" width={1100} height={946} unoptimized />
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
