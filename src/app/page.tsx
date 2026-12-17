import { DeltaView } from "@/components/DeltaView";
import { Lines } from "@/components/Lines";
import { ProjectCard, UpcomingCard } from "@/components/ProjectCard";
import { cases, upcoming } from "@/content/cases";
import { history, profile, strengths, workingStyle } from "@/content/profile";
import styles from "./page.module.css";

export default function Home() {
  const emailReady = profile.email.includes("@");

  return (
    <div className="page">
      <section className={styles.hero} aria-labelledby="hero-title">
        <h1 id="hero-title" className={styles.headline}>
          {profile.headline.before}
          <span className={styles.accent}>{profile.headline.accent}</span>
          {profile.headline.after}
        </h1>
        <Lines sentences={profile.sub} className={styles.sub} />
        <ul className={styles.words} aria-label="나를 설명하는 단어">
          {profile.words.map((word) => (
            <li key={word} className={styles.word}>
              {word}
            </li>
          ))}
        </ul>
      </section>

      <section className={styles.section} aria-labelledby="strengths-title">
        <h2 id="strengths-title" className={styles.sectionTitle}>
          잘하는 일 세 가지
        </h2>
        <ol className={styles.strengths}>
          {strengths.map((item) => (
            <li key={item.word} className={styles.strength}>
              <p className={styles.strengthWord}>{item.word}</p>
              <h3 className={styles.strengthTitle}>{item.title}</h3>
              <Lines sentences={item.lines} className={styles.strengthLines} />
              <div className={styles.deltas}>
                {item.deltas.map((delta) => (
                  <DeltaView key={delta.label} delta={delta} />
                ))}
              </div>
              <p className={styles.source}>{item.source}에서 한 일입니다.</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="projects" className={styles.section} aria-labelledby="projects-title">
        <h2 id="projects-title" className={styles.sectionTitle}>
          프로젝트
        </h2>
        <ul className={styles.cards}>
          {cases.map((item, index) => (
            <ProjectCard key={item.slug} item={item} priority={index < 2} />
          ))}
          <UpcomingCard {...upcoming} />
        </ul>
      </section>

      <section id="about" className={styles.section} aria-labelledby="about-title">
        <h2 id="about-title" className={styles.sectionTitle}>
          소개
        </h2>
        <div className={styles.about}>
          <div>
            <h3 className={styles.aboutTitle}>일하는 방식</h3>
            <Lines sentences={workingStyle} />
          </div>
          <div>
            <h3 className={styles.aboutTitle}>지나온 길</h3>
            <dl className={styles.history}>
              {history.map((step) => (
                <div key={step.period} className={styles.historyRow}>
                  <dt>{step.period}</dt>
                  <dd>{step.what}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <h2 id="contact-title" className={styles.sectionTitle}>
          연락
        </h2>
        <dl className={styles.contact}>
          <div className={styles.contactRow}>
            <dt>이메일</dt>
            <dd>{emailReady ? <a href={`mailto:${profile.email}`}>{profile.email}</a> : profile.email}</dd>
          </div>
          <div className={styles.contactRow}>
            <dt>GitHub</dt>
            <dd>
              <a href={profile.github}>{profile.github.replace("https://", "")}</a>
            </dd>
          </div>
        </dl>
      </section>
    </div>
  );
}
