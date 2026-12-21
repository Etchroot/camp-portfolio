import type { CaseLink } from "./cases";

// 대표 프로젝트 세 개 밖의 프로젝트 목록. 케이스가 있으면 caseSlug로 잇는다.
// 사실 출처: 노션 AI Native 개발자 이력서 20261209, 상세 포트폴리오 20261107

export type OtherProject = {
  title: string;
  period: string;
  team: string;
  lines: string[];
  caseSlug?: string;
  links?: CaseLink[];
};

export const otherProjects: OtherProject[] = [
  {
    title: "잔향",
    period: "2026.03 ~ 08",
    team: "5인 팀",
    lines: ["일기의 감정을 분석해 어울리는 향을 추천하는 AI 서비스입니다.", "향료 2,387개를 3D 지도로 보여 줍니다."],
    caseSlug: "janhyang",
  },
  {
    title: "심해 원정대",
    period: "2026.11 ~ 운영 중",
    team: "1인 개발",
    lines: ["모든 접속자가 잠수정 하나를 30초씩 이어 조종하는 실시간 협동 웹 게임입니다."],
    caseSlug: "deepsea",
  },
  {
    title: "냉톡",
    period: "2026.09 ~ 진행 중",
    team: "1인 개발",
    lines: ["대화로 냉장고 재고를 관리하고 레시피를 추천받는 AI 서비스입니다.", "AI는 제안만 하고 사용자가 승인한 것만 저장합니다."],
    caseSlug: "naengtalk",
  },
  {
    title: "비눗방울은 괜찮잖아",
    period: "2026.07",
    team: "1인 개발",
    lines: ["입김으로 비눗방울을 만드는 토스 미니앱입니다.", "약 2주 만에 정식 출시했습니다."],
    caseSlug: "bubble",
  },
  {
    title: "Clean to Continue",
    period: "2026.08",
    team: "1인 개발",
    lines: ["게임 장비를 청소하며 추억을 되살리는 3D 웹 게임입니다.", "AI 코딩 도구와 게임 제작 도구를 연결해 9일 만에 만들었습니다."],
    caseSlug: "clean-to-continue",
  },
  {
    title: "AloeTurtle",
    period: "2026.11 ~ 12",
    team: "1인 개발",
    lines: ["바탕화면에서 쓰는 데스크톱 앱 다섯 가지입니다.", "서버 없이 돌아가게 기획해 Windows와 macOS용으로 무료 배포했습니다."],
    links: [{ label: "받아 보기", href: "https://aloeturtle.itch.io" }],
  },
  {
    title: "Music Director",
    period: "2026.10",
    team: "1인 제작",
    lines: [
      "곡 기획부터 가사 영상까지 잇는 제작 자동화 도구입니다.",
      "세 곡을 만드는 동안 기획에서 영상까지 걸리는 시간이 약 6시간 15분에서 약 57분으로 줄었습니다.",
    ],
    links: [{ label: "설명 문서", href: "https://github.com/Etchroot/mg-marketplace/blob/main/plugins/music-director/README.md" }],
  },
  {
    title: "Gidda",
    period: "2026.01",
    team: "팀 프로젝트",
    lines: ["사진을 기기 밖으로 보내지 않는 AI 사진 관리 앱입니다.", "기기 안의 데이터 구조를 설계하고 AI 분석과 서버 연결을 하나로 합쳤습니다."],
    links: [{ label: "영상", href: "https://youtube.com/shorts/1BlN9dUmyt8" }],
  },
  {
    title: "Ski Shooter VR",
    period: "2024.12 ~ 2025.02",
    team: "2인 팀",
    lines: ["Unity로 만든 VR 슈팅 게임입니다.", "기획과 맵, 장애물, 순위표를 맡았고 VR 기기에서 1초에 평균 약 70장을 그리도록 가볍게 했습니다."],
    links: [{ label: "영상", href: "https://youtu.be/k9Zax2RGLsk" }],
  },
];
