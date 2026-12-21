import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { type CaseSection, getCase } from "@/content/cases";
import { DeltaView } from "./DeltaView";
import { Lines } from "./Lines";
import styles from "./CasePage.module.css";

// 모든 프로젝트가 같은 여섯 칸을 쓴다: 문제, 내 역할과 판단, 과정, 결과, 배운 점, 링크.
function Section({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <section className={styles.section} aria-labelledby={`case-${index}`}>
      <h2 id={`case-${index}`} className={styles.sectionTitle}>
        <span className={styles.index}>{index}</span>
        {title}
      </h2>
      <div className={styles.sectionBody}>{children}</div>
    </section>
  );
}

function Paragraphs({ section }: { section?: CaseSection }) {
  if (!section) return <p className={styles.pending}>작성 중입니다.</p>;
  return (
    <div className={styles.paragraphs}>
      {section.paragraphs.map((sentences) => (
        <Lines key={sentences[0]} sentences={sentences} />
      ))}
    </div>
  );
}

export function CasePage({ slug }: { slug: string }) {
  const item = getCase(slug);

  return (
    <article className="page">
      <header className={styles.header}>
        <Link href="/#projects" className={styles.back}>
          프로젝트 목록으로
        </Link>
        <p className={styles.meta}>
          {item.team} | {item.period}
        </p>
        <h1 className={styles.title}>{item.title}</h1>
        <p className={styles.summary}>{item.summary}</p>
      </header>

      {item.thumb ? (
      <Image
        src={item.thumb}
        alt={item.thumbAlt ?? ""}
        className={styles.cover}
        sizes="(max-width: 1264px) 100vw, 1200px"
        placeholder="blur"
        priority
      />
      ) : null}

      <div className={styles.body}>
        <Section index={1} title="문제">
          <Paragraphs section={item.problem} />
        </Section>

        <Section index={2} title="내 역할과 판단">
          <Paragraphs section={item.role} />
          {item.role ? (
            <ol className={styles.decisions}>
              {item.role.decisions.map((decision, index) => (
                <li key={decision.choice} className={styles.decision}>
                  <p className={styles.decisionIndex}>판단 {index + 1}</p>
                  <dl className={styles.decisionRows}>
                    <div className={styles.decisionRow}>
                      <dt>상황</dt>
                      <dd>{decision.situation}</dd>
                    </div>
                    <div className={`${styles.decisionRow} ${styles.choice}`}>
                      <dt>내 결정</dt>
                      <dd>{decision.choice}</dd>
                    </div>
                    <div className={styles.decisionRow}>
                      <dt>결과</dt>
                      <dd>{decision.result}</dd>
                    </div>
                  </dl>
                </li>
              ))}
            </ol>
          ) : null}
        </Section>

        <Section index={3} title="과정">
          {item.process ? (
            <div className={styles.process}>
              <div>
                <h3 className={styles.processTitle}>AI가 한 것</h3>
                <Lines sentences={item.process.ai} />
              </div>
              <div>
                <h3 className={styles.processTitle}>내가 결정한 것</h3>
                <Lines sentences={item.process.me} />
              </div>
            </div>
          ) : (
            <p className={styles.pending}>작성 중입니다.</p>
          )}
        </Section>

        <Section index={4} title="결과">
          {item.result ? (
            <div className={styles.deltas}>
              {item.result.deltas.map((delta) => (
                <DeltaView key={delta.label} delta={delta} />
              ))}
            </div>
          ) : null}
          <Paragraphs section={item.result} />
          {item.result && item.result.figures.length > 0 ? (
            <ul className={styles.figures}>
              {item.result.figures.map((figure) => (
                <li key={figure.alt} className={figure.wide ? styles.wide : undefined}>
                  <figure>
                    <Image
                      src={figure.src}
                      alt={figure.alt}
                      className={styles.figureImage}
                      sizes="(max-width: 720px) 280px, (max-width: 1264px) 30vw, 300px"
                      placeholder="blur"
                    />
                    <figcaption className={styles.caption}>{figure.caption}</figcaption>
                  </figure>
                </li>
              ))}
            </ul>
          ) : null}
        </Section>

        <Section index={5} title="배운 점">
          <Paragraphs section={item.learned} />
        </Section>

        <Section index={6} title="링크">
          <ul className={styles.links}>
            {item.links.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{link.label}</a>
              </li>
            ))}
          </ul>
          {item.linkNote ? <p className={styles.linkNote}>{item.linkNote}</p> : null}
        </Section>
      </div>
    </article>
  );
}
