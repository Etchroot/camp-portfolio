// 사실 출처: 작업 폴더 docs/03_project-facts.md, brand.md
// 확인하지 못한 값은 [확인 필요: 무엇]으로 둔다.

export const profile = {
  name: "차명근",
  role: "화면과 서버를 함께 만드는 개발자",
  headline: {
    before: "기획부터 출시까지 ",
    accent: "끝까지",
    after: " 만듭니다.",
  },
  sub: ["화면과 서버를 함께 만드는 개발자 차명근입니다.", "AI와 일하고 결과는 직접 검증합니다."],
  words: ["재는", "출시하는", "검증하는"],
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
    source: "글로 쓴 캐릭터를 AI가 그림 카드로 만들어 대결시키는 게임 이매진아레나에서 한 일입니다.",
  },
  {
    word: "출시하는",
    title: "화면부터 서버와 DB까지 이어 출시하고 운영합니다",
    lines: [
      "기획, 화면, 서버, 출시를 혼자 맡아 토스 앱 안의 미니앱으로 내놓았습니다.",
      "출시 뒤 4주 동안 쌓인 기록입니다.",
    ],
    deltas: [
      { label: "플레이한 사람", after: "66명" },
      { label: "대결", after: "2,325판" },
    ],
    source: "글로 쓴 캐릭터를 AI가 그림 카드로 만들어 대결시키는 게임 이매진아레나에서 한 일입니다.",
  },
  {
    word: "검증하는",
    title: "AI가 만든 결과를 직접 확인하고 바로잡습니다",
    lines: [
      "사용자가 쓴 글을 AI가 그림으로 그리는 게임이라 어떤 그림을 막을지 기준이 필요했습니다.",
      "AI 코딩 도구는 선정적인 의상을 모두 막자고 했지만 그러면 문제없는 그림까지 막힙니다.",
      "그림을 직접 보며 기준을 좁혔고 문제 그림만 막히는지 확인했습니다.",
    ],
    deltas: [
      { label: "문제 그림 차단", after: "12회 모두" },
      { label: "정상 그림 통과", after: "53장 모두" },
    ],
    source: "글로 쓴 캐릭터를 AI가 그림 카드로 만들어 대결시키는 게임 이매진아레나에서 한 일입니다.",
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

// 이력. 사실 출처: 노션 AI Native 개발자 이력서 20261209
// 생년월일, 전화번호, 주소, 이메일은 넣지 않는다.
export type ResumeGroup = { title: string; items: Step[] };

export const resume: ResumeGroup[] = [
  {
    title: "학력",
    items: [{ period: "2013.03 ~ 2020.02", what: "경상국립대학교 신소재공학부 고분자공학과 졸업" }],
  },
  {
    title: "경력",
    items: [{ period: "2020.10 ~ 2023.03", what: "대한고분자 연구원. 발수제 연구와 제작, 품질 검수, 성분 분석" }],
  },
  {
    title: "교육",
    items: [
      { period: "2026.10 ~ 2027.02", what: "원티드 AI 네이티브 커리어 캠프 (수료 예정)" },
      { period: "2025.12 ~ 2026.03", what: "청년취업사관학교 Microsoft AI 엔지니어 과정" },
      { period: "2024.09 ~ 2025.02", what: "메디치 교육센터 프로젝트 기반 VR 콘텐츠 개발 과정" },
    ],
  },
  {
    title: "수상과 활동",
    items: [
      { period: "2026.11", what: "이매진아레나 게임물관리위원회 15세이용가 등급분류" },
      { period: "2026.08", what: "Microsoft AI 엔지니어 과정 파이널 프로젝트 최종 발표 우승 (잔향)" },
      { period: "2026.08", what: "OpenAI Game Builders Seoul 참가 (Clean to Continue)" },
      { period: "2026", what: "모두의 창업 1차 예선 선발" },
      { period: "2019.06", what: "경남학생발명 창의력대전 팀 은상" },
      { period: "2018", what: "학생창업 국제 컨퍼런스 팀 우수아이템상과 개인 최우수상" },
      { period: "2018", what: "U300 학생 창업유망팀 본선 300팀 선발" },
      { period: "2018", what: "캡스톤 디자인 경진대회 개인 은상, 프리마켓 경진대회 팀 우수상" },
    ],
  },
  {
    title: "자격",
    items: [
      { period: "2026.03", what: "AI-900 (Microsoft)" },
      { period: "2019.05", what: "특허 출원" },
      { period: "2018.08", what: "위험물산업기사" },
    ],
  },
];

// 이 사이트(한 일을 모두 담은 포트폴리오)에서 지원용 포트폴리오를 다시 만든 예.
export const tailoring = {
  lines: [
    "이 사이트는 한 일을 모두 담은 포트폴리오입니다.",
    "회사에 지원할 때는 여기서 그 일에 맞는 프로젝트를 고르고 소개와 디자인을 바꿔 새로 만듭니다.",
    "아래 표는 넥슨 AI본부 웹 프론트엔드 엔지니어(인턴)와 차카다 모바일 서비스 및 게임 개발자에 지원하며 다시 만든 예입니다.",
  ],
  rows: [
    {
      what: "한 줄 소개",
      here: "기획부터 출시까지 끝까지 만듭니다.",
      nexon: "사용자가 직접 고쳐 쓸 수 있는 AI 화면 컴포넌트를 만듭니다.",
      chakada: "아이디어를 게임으로 만들어 출시와 운영까지 합니다.",
    },
    {
      what: "프로젝트",
      here: "열두 개를 모두 담았습니다.",
      nexon: "그 일과 가까운 세 개(이매진아레나, 스노우볼 꾸미기, 잔향)만 자세히 썼습니다.",
      chakada: "게임 세 개(이매진아레나, 누가할래, 심해 원정대)만 자세히 썼습니다.",
    },
    {
      what: "앞세운 내용",
      here: "기획부터 출시와 운영까지 한 일",
      nexon: "AI 결과를 고쳐 쓰는 화면, 공용 화면 부품, 3D 로딩",
      chakada: "작게 만들어 빨리 내놓고 반응을 숫자로 보며 계속 고쳐 온 일",
    },
    {
      what: "디자인",
      here: "종이색 바탕과 빨간 펜 색",
      nexon: "넥슨 공식 홈페이지의 분위기를 참고",
      chakada: "차카다 홈페이지의 색과 배치를 따름",
    },
    {
      what: "글",
      here: "풀어 쓴 문장",
      nexon: "짧게 끊어 쓴 글",
      chakada: "문장으로 쓰되 기술 용어는 풀지 않음",
    },
    {
      what: "만든 도구",
      here: "Next.js",
      nexon: "그 일에서 쓰는 React와 Vite",
      chakada: "React와 Vite",
    },
    {
      what: "형식",
      here: "웹",
      nexon: "웹과 9쪽 PDF",
      chakada: "웹",
    },
  ],
  links: [
    { label: "넥슨 지원용 포트폴리오 보기", href: "https://nexon-portfolio.pages.dev" },
    { label: "차카다 지원용 포트폴리오 보기", href: "https://chakada-portfolio.vercel.app" },
  ],
};
