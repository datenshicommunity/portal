import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { FaDiscord } from "react-icons/fa6";
import Halo from "@/components/sky/halo";
import Mist from "@/components/sky/mist";
import Moon from "@/components/sky/moon";
import { Button } from "@/components/ui/button";
import { subscribeInView } from "@/lib/scene";
import { beatmapUrl, coverStyle, MODES, type ServerData, STYLES } from "@/lib/server";
import { cn } from "@/lib/uiUtils";
import styles from "./hero.module.css";

const YOHANE = { src: "/static/images/home/yohane.webp", width: 894, height: 1095, unoptimized: true, priority: true };
// How far each floating score moves with the mouse. Different values give them different distances.
const CARD_DEPTHS = [34, 52, 24];

/** The opening: an approach circle closes on the moon, and on the hit the shadow turns into Yohane in full colour. */
export default function Hero({ server: { players, firsts } }: { server: ServerData }) {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = ref.current!;
    const layers = [...root.querySelectorAll<HTMLElement>("[data-depth]")];
    return subscribeInView(root, ({ x, y }) => {
      for (const layer of layers) {
        const depth = Number(layer.dataset.depth);
        const tilt = layer.dataset.tilt ? ` perspective(700px) rotateY(${x * 7}deg) rotateX(${-y * 6}deg)` : "";
        layer.style.transform = `translate3d(${-x * depth * 0.7}px,${-y * depth * 0.5}px,0)${tilt}`;
      }
    });
    // A new number of floating scores is a new set of layers.
  }, [firsts.length]);

  return (
    <section ref={ref} className={styles.hero}>
      <div className={styles.stage} aria-hidden>
        <div className={styles.disc}>
          <div data-depth={10} className="absolute inset-0">
            <Moon />
          </div>
          <span className={styles.approach} />
          <span className={styles.burst} />
          <span className={styles.hit}>300</span>
        </div>
        <div className={styles.girl}>
          <div data-depth={26} className="absolute inset-0">
            <div className={styles.float}>
              <Image {...YOHANE} alt="" className={styles.shade} />
              <Image {...YOHANE} alt="" className={styles.lit} />
              <Halo className={styles.halo} />
            </div>
          </div>
        </div>
      </div>
      <Mist className={styles.mist} />

      <div className={styles.copy}>
        <h1>The osu! private server from Indonesia</h1>
        <p>
          Vanilla, Relax and ScoreV2 leaderboards for osu!, taiko, catch and mania. Free to play, on our own client or on osu!
          stable.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg" className="max-sm:flex-1">
            <Link href="/play">Play now</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="max-sm:flex-1">
            <Link href="/discord">
              <FaDiscord size={22} className="max-sm:hidden" />
              Join our Discord
            </Link>
          </Button>
        </div>
        <dl className="mt-11 flex gap-7 md:gap-10">
          {[
            { label: "Players", value: players?.toLocaleString("en-US") },
            { label: "Leaderboards", value: "11" },
            { label: "Since", value: "2020" },
          ].map(
            ({ label, value }) =>
              value && (
                <div key={label}>
                  <dt className="text-[15px] text-primary-50/75">{label}</dt>
                  <dd className="text-2xl font-extrabold tabular-nums md:text-[28px] md:leading-tight">{value}</dd>
                </div>
              ),
          )}
        </dl>
      </div>

      {firsts.slice(0, 3).map((score, i) => (
        <div key={i} data-depth={CARD_DEPTHS[i]} data-tilt="1" className={cn(styles.card, styles[`card${i}`])}>
          <a href={beatmapUrl(score)}>
            <span className={styles.cover} style={coverStyle(score.set, "list")} />
            <span className="min-w-0">
              <b>
                {score.player.username} took <em>#1</em>
              </b>
              <span>{score.title}</span>
              <span>
                {score.pp}pp, {MODES[score.mode]?.name} {STYLES[score.style]?.name}
              </span>
            </span>
          </a>
        </div>
      ))}
    </section>
  );
}
