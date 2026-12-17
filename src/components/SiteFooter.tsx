import { profile } from "@/content/profile";
import styles from "./SiteFooter.module.css";

export function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <div className="page">
        <p>
          {profile.name} | {profile.role}
        </p>
      </div>
    </footer>
  );
}
