import type { Metadata } from "next";
import Link from "next/link";
import styles from "./not-found.module.css";

export const metadata: Metadata = { title: "없는 주소" };

export default function NotFound() {
  return (
    <div className={`page ${styles.wrap}`}>
      <h1 className={styles.title}>없는 주소입니다.</h1>
      <p className={styles.text}>주소가 바뀌었거나 잘못 입력되었습니다.</p>
      <Link href="/" className={styles.link}>
        첫 화면으로 가기
      </Link>
    </div>
  );
}
