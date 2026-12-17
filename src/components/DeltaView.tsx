import type { Delta } from "@/content/profile";
import styles from "./DeltaView.module.css";

// 전후 비교. 고치기 전 숫자는 줄을 긋고 고친 숫자는 빨간 펜으로 쓴다.
export function DeltaView({ delta }: { delta: Delta }) {
  return (
    <div className={styles.delta}>
      <span className={styles.label}>{delta.label}</span>
      <span className={styles.values}>
        {delta.before ? (
          <>
            <s className={styles.before}>{delta.before}</s>
            <span className="sr-only">에서</span>
          </>
        ) : null}
        <strong className={delta.before ? styles.after : styles.plain}>{delta.after}</strong>
      </span>
    </div>
  );
}
