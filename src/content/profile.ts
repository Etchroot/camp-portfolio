// 사실 출처: 작업 폴더 docs/03_project-facts.md, brand.md
// 확인하지 못한 값은 [확인 필요: 무엇]으로 둔다.

export const profile = {
  name: "차명근",
  role: "웹 프론트엔드 개발자",
  headline: {
    before: "사람이 ",
    accent: "고쳐 쓰는",
    after: " AI 화면을 만듭니다.",
  },
  sub: ["웹 프론트엔드 개발자 차명근입니다.", "직접 만든 서비스를 출시하고 운영합니다."],
  words: ["출시하는", "재는", "검증하는"],
  email: "[확인 필요: 이메일]",
  github: "https://github.com/Etchroot",
};

export type Delta = {
  label: string;
  before?: string;
  after: string;
};

export type Strength = {
  word: string;
  title: string;
  lines: string[];
  deltas: Delta[];
  source: string;
};

export const strengths: Strength[] = [
  {
    word: "출시하는",
    title: "화면부터 서버와 DB까지 이어 출시하고 운영합니다",
    lines: [
      "기획, 화면, 서버, 출시를 혼자 맡아 토스 앱 안의 미니앱으로 내놓았습니다.",
      "출시 뒤 약 2주 동안 쌓인 기록입니다.",
    ],
    deltas: [
      { label: "실제 플레이한 사람", after: "47명" },
      { label: "대결", after: "1,379판" },
    ],
    source: "이매진아레나",
  },
  {
    word: "재는",
    title: "AI 기능의 속도와 비용을 재고 줄입니다",
    lines: [
      "AI가 승패를 계산하고 전투 이야기를 쓰는 동안 사용자는 기다려야 했습니다.",
      "AI 모델을 네 단계에 걸쳐 바꾸며 단계마다 시간과 비용을 쟀습니다.",
    ],
    deltas: [
      { label: "대결 1판 대기 시간", before: "86~97초", after: "약 11초" },
      { label: "대결 1판 AI 비용", before: "약 46원", after: "약 4.5원" },
    ],
    source: "이매진아레나",
  },
  {
    word: "검증하는",
    title: "AI가 만든 결과를 직접 확인하고 바로잡습니다",
    lines: [
      "AI 코딩 도구는 그림 검수 기준을 수영복과 속옷 전면 금지로 넓게 잡았습니다.",
      "그림을 직접 보며 기준을 좁혔고 문제 그림만 막히는지 확인했습니다.",
    ],
    deltas: [
      { label: "문제 그림 차단", after: "12회 모두" },
      { label: "정상 그림 통과", after: "53장 모두" },
    ],
    source: "이매진아레나",
  },
];

export type Step = { period: string; what: string };

export const history: Step[] = [
  { period: "2020.10 ~ 2023.03", what: "대한고분자 연구원. 발수제 연구와 품질 검수" },
  { period: "2024.09 ~ 2025.02", what: "프로젝트 기반 VR 콘텐츠 개발 과정" },
  { period: "2025.12 ~ 2026.03", what: "Microsoft AI 엔지니어 과정" },
  { period: "2026.10 ~ 2027.02", what: "원티드 AI 네이티브 커리어 캠프 (수료 예정)" },
];

export const workingStyle: string[] = [
  "코드는 AI 코딩 도구가 쓰고 저는 설계와 판단과 검증을 맡습니다.",
  "기능마다 설계 문서와 구현 계획을 먼저 쓰게 하고 승인한 뒤에 만들게 합니다.",
  "AI의 보고는 그대로 믿지 않고 화면과 실측으로 확인합니다.",
];
