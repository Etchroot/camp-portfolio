import type { StaticImageData } from "next/image";
import imagineBattle from "@/assets/img/imagine-battle.png";
import imagineBlocked from "@/assets/img/imagine-review-blocked.jpg";
import imagineRevision from "@/assets/img/imagine-revision-approve.jpg";
import imagineThumb from "@/assets/img/imagine-thumbnail.jpg";
import nugaHomeAfter from "@/assets/img/nuga-home-after.png";
import nugaHomeBefore from "@/assets/img/nuga-home-before.png";
import nugaPrepare from "@/assets/img/nuga-prepare.png";
import nugaThumb from "@/assets/img/nuga-thumbnail.png";
import snowCustomize from "@/assets/img/snow-customize.jpg";
import snowThumb from "@/assets/img/snow-og-newyear.jpg";
import snowPick from "@/assets/img/snow-pick-ornament.jpg";
import snowRead from "@/assets/img/snow-read-message.jpg";
import { moreCases } from "./more-cases";
import type { Delta } from "./profile";

// 사실 출처
// 이매진아레나, 스노우볼 꾸미기: 작업 폴더 docs/03_project-facts.md
// 스노우볼 꾸미기 과정: Team-Project-2 저장소 docs/위임로그/차명근.md
// 누가할래: project1 저장소 README.md, docs/ai-usage.md, docs/점검보고서.md, 2.0 구현 계획서
// 확인하지 못한 값은 [확인 필요: 무엇]으로 둔다.

export type CaseLink = { label: string; href: string };

export type CaseSection = {
  // 한 문단은 문장 배열이다. 문장마다 줄을 바꿔 보여 준다.
  paragraphs: string[][];
};

// 판단 하나는 상황, 내 결정, 결과 세 줄로 쓴다.
export type Decision = {
  situation: string;
  choice: string;
  result: string;
};

export type Figure = {
  src: StaticImageData;
  alt: string;
  caption: string;
  // 가로로 긴 그림은 본문 폭을 모두 쓴다.
  wide?: boolean;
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
  // 대표 프로젝트만 대표 그림을 둔다.
  thumb?: StaticImageData;
  thumbAlt?: string;
  highlight: Delta;
  // 아래 칸은 케이스를 쓸 때 채운다. 비어 있으면 작성 중으로 보인다.
  problem?: CaseSection;
  role?: CaseSection & { decisions: Decision[] };
  process?: ProcessSection;
  result?: CaseSection & { deltas: Delta[]; figures: Figure[] };
  learned?: CaseSection;
  links: CaseLink[];
  linkNote?: string;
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
    problem: {
      paragraphs: [
        [
          "이매진아레나는 사용자가 캐릭터의 생김새와 성격을 글로 쓰면 AI가 카드 그림을 그려 주는 게임입니다.",
          "다른 사용자의 캐릭터와 맞붙으면 AI가 전투 이야기를 써서 보여 줍니다.",
        ],
        [
          "누구나 쓴 글이 그대로 그림이 되면 서비스 기준을 넘는 그림이 섞입니다.",
          "그렇다고 넓게 막으면 문제없는 캐릭터까지 거절됩니다.",
        ],
        [
          "대결 결과를 보려면 86~97초를 기다려야 했습니다.",
          "AI가 승패를 계산하고 이야기를 쓰는 데 드는 시간입니다.",
        ],
      ],
    },
    role: {
      paragraphs: [
        [
          "기획부터 화면과 서버 개발, 출시와 운영까지 혼자 맡았습니다.",
          "코드는 AI 코딩 도구(Claude Code)가 썼습니다.",
          "저는 무엇을 만들지 설계하고 결과를 판단하고 검증했습니다.",
        ],
      ],
      decisions: [
        {
          situation: "AI 코딩 도구가 수영복과 속옷, 노출 자세를 모두 막자고 제안했습니다.",
          choice: "중요 부위가 드러나거나 그렇게 보이는 것만 막도록 기준을 좁혔습니다.",
          result: "문제 그림은 12회 모두 막혔고 정상 그림 53장은 모두 통과했습니다.",
        },
        {
          situation: "기준에 걸린 글을 그냥 거절하면 사용자는 처음부터 다시 써야 합니다.",
          choice: "AI가 문제 표현만 고친 수정안을 내고 바뀐 곳을 표시해 사용자가 승인하게 했습니다.",
          result: "막혀도 수정안을 그대로 쓰거나 직접 고쳐서 다시 그릴 수 있습니다.",
        },
        {
          situation: "그림 확인을 더 비싼 AI 모델로 바꾸자는 제안이 있었습니다.",
          choice: "비용이 약 14배라 거절하고 싼 모델에 확인할 항목을 정해 주는 방식을 택했습니다.",
          result: "그림을 확인하는 비용을 낮게 유지했습니다.",
        },
      ],
    },
    process: {
      ai: [
        "기능마다 설계 문서와 구현 계획을 쓰고 승인받은 뒤 코드를 썼습니다.",
        "AI 모델을 바꿀 때마다 같은 사례로 여러 번 돌린 비교 결과를 냈습니다.",
      ],
      me: [
        "그림 기준을 말로 정의하고 기준을 피해 가는 글을 직접 써서 시험했습니다.",
        "통과했다고 보고된 그림에서 문제 그림을 직접 찾아 바로잡았습니다.",
        "AI가 8원으로 추정한 그림 한 장 값을 사용량 화면에서 실측해 0.7센트로 바로잡았습니다.",
        "실제 서비스를 바꾸는 명령은 직접 실행했습니다.",
      ],
    },
    result: {
      deltas: [
        { label: "대결 1판 대기 시간", before: "86~97초", after: "약 11초" },
        { label: "대결 1판 AI 비용", before: "약 46원", after: "약 4.5원" },
        { label: "출시 뒤 약 2주 동안 실제 플레이", after: "47명" },
        { label: "같은 기간 대결", after: "1,379판" },
      ],
      paragraphs: [
        ["대기 시간과 비용은 AI 모델을 네 단계에 걸쳐 바꾼 결과입니다."],
        [
          "2026년 11월 24일 토스 앱 안의 미니앱으로 출시했습니다.",
          "출시 전에 게임물관리위원회에서 15세이용가 등급을 받았습니다.",
        ],
      ],
      figures: [
        {
          src: imagineBlocked,
          alt: "이매진아레나에서 캐릭터 글이 기준에 걸려 막힌 화면",
          caption: "기준에 걸려 막힌 화면입니다. 생김새만 고치거나 전체를 고쳐 다시 그릴 수 있습니다.",
        },
        {
          src: imagineRevision,
          alt: "이매진아레나에서 AI가 고친 수정안을 확인하는 화면",
          caption: "AI가 고친 곳을 표시한 수정안입니다. 그대로 그릴지 직접 고칠지 사용자가 고릅니다.",
        },
        {
          src: imagineBattle,
          alt: "이매진아레나 대결 화면",
          caption: "AI가 쓴 전투 이야기를 보는 대결 화면입니다.",
        },
      ],
    },
    learned: {
      paragraphs: [
        ["수정안을 승인한 기록을 보고 사용자가 원하는 것은 자기 글을 지키는 것임을 알았습니다."],
        [
          "AI의 완료 보고와 추정치는 실제 결과로 다시 확인해야 했습니다.",
          "다음에는 합격 기준을 숫자로 먼저 적고 시작하겠습니다.",
        ],
      ],
    },
    links: [{ label: "실서비스 (토스 앱 미니앱)", href: "https://imaginarena.com" }],
    linkNote: "저장소는 비공개입니다.",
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
    problem: {
      paragraphs: [
        [
          "캠프 동기 15명에게 물었더니 8명이 받은 축하 메시지를 다시 찾아본 적이 없다고 답했습니다.",
          "그중 7명은 다시 볼 계기가 없다고 했습니다.",
        ],
        [
          "그래서 메시지가 장식으로 남는 3D 스노우볼을 만들었습니다.",
          "내 스노우볼 링크를 보내면 친구들이 메시지를 담은 장식을 하나씩 달아 줍니다.",
        ],
        [
          "만들고 보니 3D 모델 파일이 무거웠습니다.",
          "느린 통신과 느린 기기 조건으로 재 보니 3D 모델까지 다 받는 데 22.4초가 걸렸습니다.",
        ],
      ],
    },
    role: {
      paragraphs: [
        [
          "개발 1명과 디자인 2명으로 이루어진 3인 팀에서 개발 담당이자 팀장을 맡았습니다.",
          "서버와 DB(데이터를 저장하는 곳), 로그인, 공유 기능을 만들었습니다.",
          "3D 모델을 가볍게 하는 일과 배포도 맡았습니다.",
          "화면 디자인은 모두 팀 디자이너 두 분이 했습니다.",
        ],
      ],
      decisions: [
        {
          situation: "친구가 남긴 메시지가 다른 사람에게 보이면 안 됩니다.",
          choice: "DB를 바깥에서 직접 읽지 못하게 막고 주인 확인을 거친 요청에만 메시지를 내주게 했습니다.",
          result: "메시지는 스노우볼 주인만 읽을 수 있습니다.",
        },
        {
          situation: "한 사람이 스노우볼을 여러 개 만들면 데이터가 겹칠 수 있습니다.",
          choice: "DB에 중복 금지 규칙을 걸고 동시에 만들 때 나는 중복 오류도 처리했습니다.",
          result: "한 ID로 스노우볼을 20개까지 겹치지 않게 만들 수 있습니다.",
        },
        {
          situation: "첫 화면에서 쓰지 않는 3D 모델까지 함께 내려받고 있었습니다.",
          choice: "배포할 때 모델을 자동으로 압축하고 지금 주제에 맞는 모델만 먼저 받게 했습니다.",
          result: "느린 통신 조건의 첫 로딩이 22.4초에서 7.8초로 줄었습니다.",
        },
      ],
    },
    process: {
      ai: [
        "AI 코딩 도구(Claude Code)가 DB 설계 파일과 앱 뼈대, 3D 모델 압축 스크립트를 썼습니다.",
        "자동 브라우저로 느린 통신과 느린 기기 조건을 흉내 내 첫 로딩을 쟀습니다.",
      ],
      me: [
        "AI가 처음 설계한 방식은 주인이 무작위 32자 링크를 보관해야 해서 불편했습니다.",
        "직접 정한 ID와 비밀번호로 여는 방식으로 다시 설계하게 했습니다.",
        "함께 쓰는 기준 코드에 바로 올리는 일과 기록 없이 올리는 일을 자동 검사로 막았습니다.",
        "팀원 작업은 임시로 먼저 합쳐 확인했고 그 과정에서 오류를 합치기 전에 찾았습니다.",
      ],
    },
    result: {
      deltas: [
        { label: "느린 통신 조건 첫 로딩", before: "22.4초", after: "7.8초" },
        { label: "크리스마스 3D 모델 용량", before: "4,058KB", after: "888KB" },
        { label: "친구 장식을 받은 스노우볼", after: "65%" },
        { label: "프로젝트 기간", after: "7일" },
      ],
      paragraphs: [
        [
          "첫 로딩은 3D 모델까지 다 받는 시간입니다.",
          "22.4초는 배포 주소에서 쟀고 7.8초는 고친 뒤 제 컴퓨터에서 빌드해 쟀습니다.",
        ],
        [
          "2026년 11월 29일 토스 앱 안의 미니앱으로 출시했습니다.",
          "발표 시점에 만들어진 스노우볼 63개 가운데 65%가 친구 장식을 받았습니다.",
        ],
        [
          "한계도 있습니다.",
          "발표 시점에 배포 주소에서 다시 재니 첫 로딩이 11.6초로 늘어 있었고 원인을 나누어 찾지 못했습니다.",
          "실제 휴대폰에서 화면이 얼마나 부드럽게 움직이는지는 재지 못했습니다.",
        ],
      ],
      figures: [
        { src: snowCustomize, alt: "스노우볼을 꾸미는 화면", caption: "주인이 스노우볼을 꾸미는 화면입니다." },
        { src: snowPick, alt: "장식을 고르는 화면", caption: "친구가 달아 줄 장식을 고르는 화면입니다." },
        { src: snowRead, alt: "장식에 담긴 메시지를 읽는 화면", caption: "주인이 장식을 눌러 메시지를 읽는 화면입니다." },
      ],
    },
    learned: {
      paragraphs: [
        ["느린 휴대폰에서는 모델 용량과 받는 순서가 첫 로딩을 좌우했습니다."],
        ["누가 무엇을 읽을 수 있는지는 화면이 아니라 DB에서 지켜야 확실했습니다."],
        [
          "다음에는 출시 뒤에도 같은 조건으로 계속 재겠습니다.",
          "다시 느려졌을 때 원인을 바로 찾기 위해서입니다.",
        ],
      ],
    },
    links: [
      { label: "체험하기", href: "https://snowglobe-rolling-paper.vercel.app" },
      { label: "GitHub", href: "https://github.com/campteam3/Team-Project-2" },
      { label: "시연 영상 (1분 30초)", href: "https://github.com/campteam3/Team-Project-2/blob/main/docs/%EC%8B%9C%EC%97%B0%EC%98%81%EC%83%81/%EC%8A%A4%EB%85%B8%EC%9A%B0%EB%B3%BC_%EB%A1%A4%EB%A7%81%ED%8E%98%EC%9D%B4%ED%8D%BC_%EC%8B%9C%EC%97%B0%EC%98%81%EC%83%81_1%EB%B6%8430%EC%B4%88.mp4" },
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
    highlight: { label: "미니게임", after: "총 100개" },
    problem: {
      paragraphs: [
        [
          "여럿이 모여 누가 할지 정할 때면 늘 가위바위보나 사다리 타기를 하게 됩니다.",
          "다른 게임을 하려면 도구를 챙기거나 규칙을 설명하느라 시간이 듭니다.",
        ],
        [
          "그래서 폰 하나로 바로 시작하는 미니게임 모음을 만들었습니다.",
          "로그인도 이름 입력도 없이 인원수를 정하고 각자 동물 하나를 고르면 시작합니다.",
          "한 판은 1~2분이면 끝납니다.",
        ],
      ],
    },
    role: {
      paragraphs: [
        [
          "기획부터 화면과 게임 규칙, 출시까지 혼자 맡았습니다.",
          "코드는 AI 코딩 도구(Claude Code)가 썼습니다.",
          "저는 무엇을 만들지 정하고 결과를 직접 해 보며 고칠 곳을 정했습니다.",
        ],
      ],
      decisions: [
        {
          situation: "처음 기획은 간단한 내기였는데 토스 미니앱에는 돈이 걸린 내용을 낼 수 없었습니다.",
          choice: "벌칙과 당번을 정하는 서비스로 바꾸고 돈과 관련된 표현을 자동 검사로 막았습니다.",
          result: "규정에 맞는 내용으로 토스 미니앱에 출시했습니다.",
        },
        {
          situation: "첫 버전을 두고 AI가 찍어낸 것 같다는 의견이 있었습니다.",
          choice: "그러데이션과 스티커 장식을 걷어 내고 흰 바탕의 단정한 목록으로 바꿨습니다.",
          result: "동물을 고르는 단계도 확인 절차를 없애 한 번 누르면 끝나게 했습니다.",
        },
        {
          situation: "게임 100개를 모두 끝까지 해 보게 했더니 약 30개에서 뒷사람이 앞사람 화면을 보고 답을 베낄 수 있었습니다.",
          choice: "베낄 수 있는 게임은 사람마다 새 문제를 내고 문제 수와 난이도는 같게 맞췄습니다.",
          result: "먼저 하든 나중에 하든 같은 조건으로 겨룹니다.",
        },
      ],
    },
    process: {
      ai: [
        "코드를 쓰는 AI와 검토하는 AI가 나뉘어 일했습니다.",
        "게임마다 테스트를 먼저 쓰고 그 테스트를 통과하도록 구현했습니다.",
        "작은 폰 크기 화면에서 게임 100개를 3명으로 한 판씩 끝까지 플레이해 점검했습니다.",
      ],
      me: [
        "서비스의 방향과 이름을 정했습니다.",
        "이름 입력을 없애고 각자 동물을 고르는 방식으로 정했습니다.",
        "결과를 뜸 들이지 않고 바로 보여 주게 했습니다.",
        "게임을 100개로 늘리되 조작 방식이나 승부 방식이 서로 달라야 한다는 기준을 세웠습니다.",
      ],
    },
    result: {
      deltas: [
        { label: "미니게임", before: "30개", after: "100개" },
        { label: "기획에서 첫 출시까지", after: "이틀" },
      ],
      paragraphs: [
        [
          "답을 베낄 수 있던 문제는 실제로 재서 확인했습니다.",
          "같은 미로 문제에서 첫 사람은 12.09초가 걸렸고 앞사람을 본 뒷사람은 1.30초 만에 풀었습니다.",
          "지금은 사람마다 다른 문제를 받습니다.",
        ],
        [
          "한계도 있습니다.",
          "점검은 자동 입력으로 했기 때문에 실제 손가락의 조작감과 여러 손가락을 동시에 대는 경우는 확인하지 못했습니다.",
        ],
      ],
      figures: [
        { src: nugaHomeBefore, alt: "누가할래 처음 버전의 홈 화면", caption: "처음 버전의 홈 화면입니다. 게임은 30개였습니다." },
        { src: nugaHomeAfter, alt: "누가할래 지금 홈 화면", caption: "지금 홈 화면입니다. 장식을 걷어 내고 게임 100개를 목록으로 보여 줍니다." },
        { src: nugaPrepare, alt: "누가할래 준비 화면", caption: "준비 화면입니다. 인원수를 정하고 각자 동물을 하나씩 고르면 시작합니다." },
      ],
    },
    learned: {
      paragraphs: [
        [
          "테스트가 모두 통과해도 화면에서 직접 해 봐야 보이는 문제가 있었습니다.",
          "배포하니 빈 화면이 나오거나 어두운 화면 설정에서 글씨가 안 보이는 문제가 그랬습니다.",
        ],
        ["AI의 보고는 주장으로 받고 실행 결과와 화면을 보고 판정했습니다."],
        ["다음에는 화면 확인을 처음부터 자동 검사에 넣겠습니다."],
      ],
    },
    links: [
      { label: "웹 데모", href: "https://etchroot.github.io/nugahallae/" },
      { label: "GitHub", href: "https://github.com/Etchroot/nugahallae" },
      { label: "시연 영상", href: "https://github.com/Etchroot/nugahallae/blob/main/docs/demo/nugahallae-demo.mp4" },
    ],
  },
];

export function getCase(slug: string): CaseStudy {
  const found = [...cases, ...moreCases].find((c) => c.slug === slug);
  if (!found) throw new Error(`케이스가 없습니다: ${slug}`);
  return found;
}

export const upcoming = {
  title: "명근 AI 챗봇",
  summary: ["이 포트폴리오의 내용을 근거로 면접관의 질문에 답하는 챗봇입니다.", "캠프 최종 프로젝트로 만듭니다."],
  status: "준비 중",
};
