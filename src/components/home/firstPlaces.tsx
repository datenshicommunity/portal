import Image from "next/image";
import { isStill } from "@/lib/motion";
import { beatmapUrl, coverStyle, type FirstPlace, MODES, STYLES } from "@/lib/server";
import { cn } from "@/lib/uiUtils";
import styles from "./firstPlaces.module.css";

/** An endless row of the newest number ones. It stops under the mouse and while a card has the focus. */
export default function FirstPlaces({ scores }: { scores: FirstPlace[] }) {
  // The row moves by half its length and starts over. Six cards are wider than any usual screen.
  const half = Math.ceil(6 / scores.length);

  return (
    <div
      className={styles.belt}
      // Moving to a focused card scrolls the row. It goes back when the focus leaves, but a still row belongs to the visitor.
      onBlur={(e) => {
        if (!isStill() && !e.currentTarget.contains(e.relatedTarget)) e.currentTarget.scrollLeft = 0;
      }}
    >
      <ul className={styles.track} style={{ animationDuration: `${half * scores.length * 11}s` }}>
        {Array.from({ length: half * 2 }, (_, copy) =>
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
                      {MODES[score.mode]?.name} {STYLES[score.style]?.name}
                      {score.difficulty && `, ${score.difficulty}`}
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
