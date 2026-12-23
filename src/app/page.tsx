import Link from "next/link";
import { DeltaView } from "@/components/DeltaView";
import { Lines } from "@/components/Lines";
import { ProjectCard, UpcomingCard } from "@/components/ProjectCard";
import { cases, upcoming } from "@/content/cases";
import { otherProjects } from "@/content/projects";
import { profile, resume, strengths, tailoring, workingStyle } from "@/content/profile";
import styles from "./page.module.css";

export default function Home() {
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
            <li key={word}>
              <a href={`#strength-${word}`} className={styles.word}>
                {word}
              </a>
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
            <li key={item.word} id={`strength-${item.word}`} className={styles.strength}>
              <p className={styles.strengthWord}>{item.word}</p>
              <h3 className={styles.strengthTitle}>{item.title}</h3>
              <Lines sentences={item.lines} className={styles.strengthLines} />
              <div className={styles.deltas}>
                {item.deltas.map((delta) => (
                  <DeltaView key={delta.label} delta={delta} />
                ))}
              </div>
              <p className={styles.source}>{item.source}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="projects" className={styles.section} aria-labelledby="projects-title">
        <h2 id="projects-title" className={styles.sectionTitle}>
          대표 프로젝트
        </h2>
        <ul className={styles.cards}>
          {cases.map((item, index) => (
            <ProjectCard key={item.slug} item={item} priority={index < 2} />
          ))}
          <UpcomingCard {...upcoming} />
        </ul>
      </section>

      <section id="all-projects" className={styles.section} aria-labelledby="all-projects-title">
        <h2 id="all-projects-title" className={styles.sectionTitle}>
          그 밖의 프로젝트
        </h2>
        <ul className={styles.others}>
          {otherProjects.map((item) => (
            <li key={item.title} className={styles.other}>
              <p className={styles.otherMeta}>
                {item.team} | {item.period}
              </p>
              <h3 className={styles.otherTitle}>{item.title}</h3>
              <Lines sentences={item.lines} className={styles.otherLines} />
              <p className={styles.otherLinks}>
                {item.caseSlug ? <Link href={`/projects/${item.caseSlug}`}>케이스 읽기</Link> : null}
                {item.links?.map((link) => (
                  <a key={link.href} href={link.href}>
                    {link.label}
                  </a>
                ))}
              </p>
            </li>
          ))}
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
            <h3 className={styles.aboutTitle}>지원하는 회사에 맞춰 다시 만듭니다</h3>
            <Lines sentences={tailoring.lines} />
          </div>
        </div>
        <div className={styles.tailorWrap}>
          <table className={styles.tailor}>
            <caption className="sr-only">이 사이트와 넥슨 지원용, 차카다 지원용 포트폴리오의 차이</caption>
            <thead>
              <tr>
                <th scope="col">바꾼 것</th>
                <th scope="col">이 사이트</th>
                <th scope="col">넥슨 지원용</th>
                <th scope="col">차카다 지원용</th>
              </tr>
            </thead>
            <tbody>
              {tailoring.rows.map((row) => (
                <tr key={row.what}>
                  <th scope="row">{row.what}</th>
                  <td>{row.here}</td>
                  <td>{row.nexon}</td>
                  <td>{row.chakada}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className={styles.tailorLink}>
          {tailoring.links.map((link) => (
            <a key={link.href} href={link.href}>
              {link.label}
            </a>
          ))}
        </p>
      </section>

      <section id="history" className={styles.section} aria-labelledby="history-title">
        <h2 id="history-title" className={styles.sectionTitle}>
          이력
        </h2>
        <div className={styles.resume}>
          {resume.map((group) => (
            <div key={group.title} className={styles.resumeGroup}>
              <h3 className={styles.aboutTitle}>{group.title}</h3>
              <dl className={styles.history}>
                {group.items.map((step) => (
                  <div key={step.what} className={styles.historyRow}>
                    <dt>{step.period}</dt>
                    <dd>{step.what}</dd>
                  </div>
                ))}
              </dl>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className={styles.section} aria-labelledby="contact-title">
        <h2 id="contact-title" className={styles.sectionTitle}>
          연락
        </h2>
        <dl className={styles.contact}>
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
