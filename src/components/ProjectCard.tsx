import Image from "next/image";
import Link from "next/link";
import type { CaseStudy } from "@/content/cases";
import { DeltaView } from "./DeltaView";
import { Lines } from "./Lines";
import styles from "./ProjectCard.module.css";

export function ProjectCard({ item, priority }: { item: CaseStudy; priority?: boolean }) {
  return (
    <li className={styles.card}>
      <Link href={`/projects/${item.slug}`} className={styles.link}>
        {item.thumb ? (
        <Image
          src={item.thumb}
          alt={item.thumbAlt ?? ""}
          className={styles.thumb}
          sizes="(max-width: 720px) 100vw, 540px"
          placeholder="blur"
          priority={priority}
        />
        ) : null}
        <div className={styles.body}>
          <p className={styles.meta}>
            {item.team} | {item.period}
          </p>
          <h3 className={styles.title}>{item.title}</h3>
          <p className={styles.summary}>{item.summary}</p>
          <div className={styles.delta}>
            <DeltaView delta={item.highlight} />
          </div>
          <span className={styles.more}>케이스 읽기</span>
        </div>
      </Link>
    </li>
  );
}

export function UpcomingCard({ title, summary, status }: { title: string; summary: string[]; status: string }) {
  return (
    <li className={`${styles.card} ${styles.upcoming}`}>
      <div className={styles.body}>
        <p className={styles.meta}>{status}</p>
        <h3 className={styles.title}>{title}</h3>
        <Lines sentences={summary} className={styles.summary} />
      </div>
    </li>
  );
}
