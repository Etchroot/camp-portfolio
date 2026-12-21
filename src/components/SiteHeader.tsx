import Link from "next/link";
import { profile } from "@/content/profile";
import styles from "./SiteHeader.module.css";

export function SiteHeader() {
  return (
    <header className={styles.header}>
      <div className={`page ${styles.inner}`}>
        <Link href="/" className={styles.name}>
          {profile.name}
        </Link>
        <nav aria-label="주요 메뉴">
          <ul className={styles.nav}>
            <li>
              <Link href="/#projects">프로젝트</Link>
            </li>
            <li>
              <Link href="/#about">소개</Link>
            </li>
            <li>
              <Link href="/#history">이력</Link>
            </li>
            <li>
              <Link href="/#contact">연락</Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
