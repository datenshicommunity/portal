import { cn } from "@/lib/uiUtils";
import styles from "./moon.module.css";

/** A full moon that is also a hit circle: white ring, ticks and arrows that turn slowly. Fills its parent. */
export default function Moon({ className }: { className?: string }) {
  return (
    <div aria-hidden className={cn(styles.moon, className)}>
      <svg viewBox="0 0 800 800" fill="none">
        <circle cx="400" cy="400" r="360" stroke="#fff" strokeWidth="9" />
        <g className={styles.turn}>
          <circle cx="400" cy="400" r="386" stroke="#fff" strokeOpacity=".6" strokeWidth="7" strokeDasharray="2 18" />
        </g>
        <g className={cn(styles.turn, styles.back)}>
          <circle cx="400" cy="400" r="330" stroke="#fff" strokeOpacity=".35" strokeWidth="2" />
          <path
            fill="#fff"
            d="M400 58l9 14h-18zM400 742l9-14h-18zM58 400l14 9v-18zM742 400l-14 9v-18z"
          />
        </g>
      </svg>
    </div>
  );
}
