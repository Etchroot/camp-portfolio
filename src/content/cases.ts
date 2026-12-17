import type { StaticImageData } from "next/image";
import imagineThumb from "@/assets/img/imagine-thumbnail.jpg";
import nugaThumb from "@/assets/img/nuga-thumbnail.png";
import snowThumb from "@/assets/img/snow-og-newyear.jpg";
import type { Delta } from "./profile";

// 사실 출처
// 이매진아레나, 스노우볼 꾸미기: 작업 폴더 docs/03_project-facts.md
// 누가할래: project1 저장소 README.md, docs/ai-usage.md
// 확인하지 못한 값은 [확인 필요: 무엇]으로 둔다.

export type CaseLink = { label: string; href: string };

export type CaseSection = {
  // 한 문단은 문장 배열이다. 문장마다 줄을 바꿔 보여 준다.
  paragraphs: string[][];
};

export type ProcessSection = {
  ai: string[];
  me: string[];
};

export type CaseStudy = {
  slug: string;
  title: string;
  summary: string;
  period: string;
  team: string;
  thumb: StaticImageData;
  thumbAlt: string;
  highlight: Delta;
  // 아래 칸은 케이스를 쓸 때 채운다. 비어 있으면 작성 중으로 보인다.
  problem?: CaseSection;
  role?: CaseSection;
  process?: ProcessSection;
  result?: CaseSection & { deltas: Delta[] };
  learned?: CaseSection;
  links: CaseLink[];
};

export const cases: CaseStudy[] = [
  {
    slug: "imaginarena",
    title: "이매진아레나",
    summary: "글로 쓴 캐릭터를 AI가 그림 카드로 만들고 서로 대결시키는 게임",
    period: "2026.09 ~ 운영 중",
    team: "1인 개발",
    thumb: imagineThumb,
    thumbAlt: "이매진아레나 대표 그림",
    highlight: { label: "대결 1판 대기 시간", before: "86~97초", after: "약 11초" },
    links: [{ label: "실서비스 (토스 앱 미니앱)", href: "https://imaginarena.com" }],
  },
  {
    slug: "snowglobe",
    title: "스노우볼 꾸미기",
    summary: "링크를 보내면 친구들이 메시지를 담은 장식을 달아 주는 3D 롤링페이퍼",
    period: "2026.11.25 ~ 12.01",
    team: "3인 팀. 개발 담당이자 팀장",
    thumb: snowThumb,
    thumbAlt: "스노우볼 꾸미기 새해 스노우볼 미리보기 그림",
    highlight: { label: "느린 통신 조건 첫 로딩", before: "22.4초", after: "7.8초" },
    links: [
      { label: "체험하기", href: "https://snowglobe-rolling-paper.vercel.app" },
      { label: "GitHub", href: "https://github.com/campteam3/Team-Project-2" },
    ],
  },
  {
    slug: "nugahallae",
    title: "누가할래",
    summary: "폰 하나로 벌칙자 한 명을 정하는 미니게임 모음",
    period: "2026.10.28 ~ 12.09",
    team: "1인 개발",
    thumb: nugaThumb,
    thumbAlt: "누가할래 대표 그림",
    highlight: { label: "기획에서 첫 버전 출시까지", after: "이틀" },
    links: [
      { label: "웹 데모", href: "https://etchroot.github.io/nugahallae/" },
      { label: "GitHub", href: "https://github.com/Etchroot/nugahallae" },
    ],
  },
];

export function getCase(slug: string): CaseStudy {
  const found = cases.find((c) => c.slug === slug);
  if (!found) throw new Error(`케이스가 없습니다: ${slug}`);
  return found;
}

export const upcoming = {
  title: "최종 프로젝트",
  summary: "캠프 4차에서 만듭니다.",
  status: "준비 중",
};
