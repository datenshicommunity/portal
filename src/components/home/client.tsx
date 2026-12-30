import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { MdOutlineFileDownload } from "react-icons/md";
import { Button } from "@/components/ui/button";
import ConnectFlag from "@/components/ui/connectFlag";
import { prefersStill, subscribeInView } from "@/lib/scene";
import { DOWNLOAD } from "@/lib/server";
import styles from "./client.module.css";

const SCREENS = ["chat", "first-start", "menu", "select"];

const POINTS = [
  "Same account, leaderboards and multiplayer rooms as osu! stable",
  "Free beatmap downloads inside the game",
  "For Windows 10 or newer and Linux, 64-bit",
];

/** Place of one screenshot in the pile. `lift` goes from 0, thrown on a table, to 1, standing in front of you. */
function pose(index: number, lift: number, x: number, y: number, scale: number) {
  const o = index - (SCREENS.length - 1);
  const down = 1 - lift;
  return (
    `translate3d(${-o * 26 * scale}px,calc(-50% + ${(o * (58 + 24 * down) + 90) * scale}px),${o * (70 + 90 * down)}px) ` +
    `rotateX(${down * 34 - y * 2}deg) rotateY(${-8 * lift - 4 * down + x * 4}deg) rotateZ(${-16 * down}deg)`
  );
}

export default function Client() {
  const section = useRef<HTMLElement>(null);
  const deck = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersStill()) return;
    const root = section.current!;
    const screens = [...deck.current!.children] as HTMLElement[];
    return subscribeInView(root, ({ x, y }) => {
      const height = window.innerHeight;
      // From `lg` up the section stays on screen while the pile rises. Below that it rises as it scrolls in.
      const pinned = window.innerWidth >= 1024;
      const box = (pinned ? root : deck.current!).getBoundingClientRect();
      const way = pinned ? (height * 0.35 - box.top) / (box.height - height * 0.75) : (height - box.top) / (height * 0.7);
      const lift = 1 - (1 - Math.min(1, Math.max(0, way))) ** 3;
      screens.forEach((screen, i) => (screen.style.transform = pose(i, lift, x, y, pinned ? 1 : 0.45)));
    });
  }, []);

  return (
    <section ref={section} id="client" className={styles.section}>
      <div className={styles.pin}>
        <div className="mx-auto grid w-full max-w-[1360px] items-center gap-x-14 gap-y-10 px-6 md:px-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="section-title">We built our own client</h2>
            <p className="lead">
              Install it, log in, play. If you have osu! already, it can bring over your beatmaps, skins, scores and settings.
            </p>
            <ul className="mt-6 grid gap-2.5 text-lg text-primary-50/90">
              {POINTS.map((point) => (
                <li key={point} className={styles.point}>
                  {point}
                </li>
              ))}
            </ul>
            <Button asChild size="lg" className="mt-8">
              <a href={DOWNLOAD}>
                <MdOutlineFileDownload size={22} />
                Download the client
              </a>
            </Button>
            <div className="mt-9 max-w-[30rem] border-t border-white/15 pt-6">
              <h3 className="text-lg font-bold">Staying on osu! stable?</h3>
              <p className="mb-4 mt-1 text-primary-50/75">
                Add one flag to your shortcut.{" "}
                <Link href="/play#stable" className="font-semibold text-primary-100 underline-offset-4 hover:underline">
                  Show me how
                </Link>
              </p>
              <ConnectFlag />
            </div>
          </div>
          <div className={styles.table} aria-hidden>
            <div ref={deck} className={styles.deck}>
              {SCREENS.map((name, i) => (
                <Image
                  key={name}
                  src={`/static/images/home/${name}.webp`}
                  alt=""
                  width={1600}
                  height={900}
                  unoptimized
                  style={{ transform: pose(i, 1, 0, 0, 0.7) }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
