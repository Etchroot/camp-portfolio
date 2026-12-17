import styles from "./Lines.module.css";

// 한 문장이 끝나면 다음 문장은 새 줄에서 시작한다 (DESIGN.md 글 배치).
export function Lines({ sentences, className }: { sentences: string[]; className?: string }) {
  return (
    <p className={`${styles.lines} ${className ?? ""}`}>
      {sentences.map((sentence) => (
        <span key={sentence} className={styles.line}>
          {sentence}
        </span>
      ))}
    </p>
  );
}
