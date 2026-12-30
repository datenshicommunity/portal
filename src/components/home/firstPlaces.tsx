import Image from "next/image";
import { beatmapUrl, coverStyle, type FirstPlace, MODES, STYLES } from "@/lib/server";
import { cn } from "@/lib/uiUtils";
import styles from "./firstPlaces.module.css";

const COPIES = 4;

/** An endless row of the newest number ones. It stops under the mouse and while a card has the focus. */
export default function FirstPlaces({ scores }: { scores: FirstPlace[] }) {
  return (
    <div className={styles.belt}>
      <ul className={styles.track}>
        {Array.from({ length: COPIES }, (_, copy) =>
          scores.map((score, i) => (
            // Only the first copy is real. The others keep the row full while it moves.
            <li key={`${copy}-${i}`} aria-hidden={copy > 0} className={cn(copy > 0 && styles.copy)}>
              <a href={beatmapUrl(score)} tabIndex={copy > 0 ? -1 : undefined} className={styles.card}>
                <span className={styles.cover} style={coverStyle(score.set, "card")} />
                <span className={styles.info}>
                  <Image src={score.player.avatar} alt="" width={50} height={50} unoptimized />
                  <span className="min-w-0">
                    <b>{score.player.username}</b>
                    <span>{score.title}</span>
                    <span>
                      {MODES[score.mode]?.name} {STYLES[score.style]?.name}, {score.difficulty}
                    </span>
                  </span>
                  <strong>
                    {score.pp}pp
                    <small>{score.accuracy.toFixed(2)}%</small>
                  </strong>
                </span>
              </a>
            </li>
          )),
        )}
      </ul>
    </div>
  );
}
