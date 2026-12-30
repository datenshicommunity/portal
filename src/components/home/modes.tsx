import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useStill } from "@/lib/motion";
import { type Board, hasBoard, MODES, SERVER, STYLES } from "@/lib/server";
import { cn } from "@/lib/uiUtils";
import styles from "./modes.module.css";

const ICONS = [
  <circle key="osu" cx="12" cy="12" r="8" />,
  <g key="taiko">
    <circle cx="12" cy="12" r="8" />
    <circle cx="12" cy="12" r="4" />
  </g>,
  <g key="catch">
    <circle cx="12" cy="8" r="4" />
    <path d="M12 12v6M8 15l4 3 4-3" />
  </g>,
  <path key="mania" d="M6 4v16M11 4v16M16 4v16" strokeWidth="3" strokeLinecap="round" />,
];

/** Four slanted panels like a character select. The open one plays gameplay and shows who leads its leaderboards. */
export default function Modes({ boards }: { boards: Board[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(0);
  const [plays, setPlays] = useState(false);
  const still = useStill();

  useEffect(() => {
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData) return;
    const observer = new IntersectionObserver((entries) => setPlays(!!entries.at(-1)?.isIntersecting), { threshold: 0.15 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.panels}>
      {MODES.map((mode, m) => {
        const active = open === m;
        return (
          <div
            key={mode.slug}
            className={cn(styles.panel, active && styles.open)}
            onPointerEnter={(e) => e.pointerType === "mouse" && window.innerWidth >= 768 && setOpen(m)}
          >
            <div className={styles.media}>
              <Image src={`/static/images/home/${mode.slug}.webp`} alt="" fill unoptimized className="object-cover" />
              {active && plays && !still && (
                <video
                  src={`/static/images/home/${mode.slug}.webm`}
                  autoPlay
                  muted
                  loop
                  playsInline
                  aria-hidden
                  onPlaying={(e) => (e.currentTarget.style.opacity = "1")}
                />
              )}
            </div>
            <div className={styles.caption}>
              <h3>
                <button type="button" aria-expanded={active} aria-controls={`mode-${mode.slug}`} onClick={() => setOpen(m)}>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
                    {ICONS[m]}
                  </svg>
                  {mode.name}
                </button>
              </h3>
              <ul id={`mode-${mode.slug}`} className={styles.leaders}>
                {STYLES.map((style, s) => {
                  if (!hasBoard(m, s)) return null;
                  const first = boards.find((b) => b.mode === m && b.style === s)?.first;
                  return (
                    <li key={style.slug}>
                      <a href={`${SERVER}/leaderboard/${style.slug}?mode=${m}`}>
                        {first && (
                          <span className={styles.avatar}>
                            <Image src={first.avatar} alt="" width={46} height={46} unoptimized />
                          </span>
                        )}
                        <span className="min-w-0">
                          <small>{style.name}</small>
                          <b>{first ? first.username : "See who leads"}</b>
                          {first && <strong>{first.pp.toLocaleString("en-US")}pp</strong>}
                        </span>
                      </a>
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>
        );
      })}
    </div>
  );
}
