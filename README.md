# 차명근 포트폴리오 (캠프 3차, 4차)

원티드 AI 네이티브 커리어 캠프 3차, 4차 제출용 포트폴리오 사이트입니다.

사이트: https://camp-portfolio-phi.vercel.app

기획부터 출시까지 끝까지 만듭니다.
화면과 서버를 함께 만드는 개발자 차명근입니다.

## 지금 상태

- 한 일을 모두 담은 포트폴리오입니다. 프로젝트 열두 개와 이력이 있습니다.
- 대표 프로젝트 세 개(이매진아레나, 스노우볼 꾸미기, 누가할래)와 그 밖의 프로젝트 다섯 개(잔향, 심해 원정대, 냉톡, 비눗방울은 괜찮잖아, Clean to Continue)는 문제, 내 역할과 판단, 과정, 결과, 배운 점, 링크 여섯 칸 케이스로 썼습니다.
- 나머지 네 개(AloeTurtle, Music Director, Gidda, Ski Shooter VR)는 짧은 카드입니다.
- 최종 프로젝트(명근 AI 챗봇) 카드는 준비 중입니다.
- 회사에 지원할 때는 이 사이트에서 그 일에 맞는 내용을 골라 다시 만듭니다. 넥슨 지원용으로 다시 만든 예를 소개 칸에 적었습니다.
- main 브랜치에 푸시하면 Vercel이 자동으로 다시 배포합니다.

## 만든 방법

| 무엇 | 어떻게 |
|---|---|
| 사이트 | Next.js(웹사이트를 만드는 틀)와 TypeScript로 만들었습니다 |
| 스타일 | 다른 도구를 더하지 않고 `DESIGN.md`의 색과 크기를 `src/app/globals.css`에 변수로 한 번만 정의해 씁니다 |
| 글 | 화면 코드와 나눠 `src/content/`의 두 파일에 모았습니다. 케이스 세 개는 같은 틀(`src/components/CasePage.tsx`)을 써서 형식이 같습니다 |
| 배포 | Vercel(인터넷 주소로 누구나 열 수 있게 올려 주는 서비스)에 올렸습니다. GitHub 저장소와 연결해 올릴 때마다 자동으로 반영됩니다 |
| 화면 확인 | Playwright(브라우저를 자동으로 움직이는 도구)로 여러 화면 폭의 스크린샷을 찍어 확인합니다. 전후는 `docs/화면수정기록.md`에 적었습니다 |

## AI 사용 지도

코드와 글 초안은 AI 코딩 도구인 Claude Code가 썼습니다.
저는 무엇을 만들지 정하고 결과를 보고 고칠 곳을 정했습니다.

| 부분 | 만든 도구 | 쓴 프롬프트와 스킬 | 사람이 결정한 것 |
|---|---|---|---|
| 역량 매트릭스, brand.md | Claude Code | [prompts/01](prompts/01_1일차_매트릭스_brand.md), [prompts/02](prompts/02_케이스_단어_DESIGN.md) | 한 줄 소개, 단어 세 개, 케이스를 AI 추천(두 개)과 다르게 세 개로 정함, 쓰지 않을 숫자 |
| DESIGN.md | Claude Code. 색 후보 세 가지를 첫 화면 시안으로 그려 비교 | [prompts/02](prompts/02_케이스_단어_DESIGN.md), 질문으로 요구를 좁히는 스킬(superpowers brainstorming) | 넥슨 지원용 사이트와 다른 디자인으로 새로 잡기, 종이와 빨간 펜 방향과 세 색 |
| 사이트 뼈대와 첫 화면 | Claude Code, create-next-app, Playwright | [prompts/02](prompts/02_케이스_단어_DESIGN.md) | 저장소 이름, 계획 승인, 연락처에서 이메일 빼기 |
| 대표 케이스 세 개 | Claude Code | [prompts/03](prompts/03_케이스1_이매진아레나.md), [prompts/04](prompts/04_케이스2_스노우볼.md), [prompts/05](prompts/05_케이스3_누가할래.md) | 케이스마다 구성 승인, 누가할래에서 강조할 숫자(이틀 대신 미니게임 100개)와 라벨 문구 |
| 넓은 화면 배치 | Claude Code, Playwright | [prompts/05](prompts/05_케이스3_누가할래.md) | 넓은 화면에서 본문이 좁게 보인다는 문제를 직접 화면을 보고 찾음 |
| 전체 프로젝트와 이력으로 넓히기 | Claude Code, 노션 연결 | [prompts/08](prompts/08_범용포트폴리오로_넓히기.md) | 이 사이트를 한 일을 모두 담은 포트폴리오로 삼고 지원용은 여기서 다시 만든다는 방향, 계획 승인 |
| 한 줄 소개 바꾸기 | Claude Code | [prompts/06](prompts/06_한줄소개_바꾸기.md) | 기획부터 출시까지 책임지는 개발이라는 방향, 후보 세 개 중 선택 |
| 최종 프로젝트 기획과 기술 선택 | Claude Code | [prompts/07](prompts/07_최종프로젝트_기술선택.md), Claude API 참고 스킬(claude-api) | 만들 것, 읽는 자료 범위, 우선순위, 기술 선택 열 항목, 성공 지표 |
| GitHub와 Vercel 배포 | Claude Code가 명령으로 실행 | 대화로 지시 | 공개 저장소로 올리기, Vercel이 저장소를 읽도록 권한을 주는 일은 직접 함 |

AI가 틀리거나 놓친 것을 잡아 고친 기록은 [docs/위임로그/차명근.md](docs/위임로그/차명근.md)에 있습니다.
AI에게 지키게 한 규칙은 [CLAUDE.md](CLAUDE.md)에 있습니다.

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
node scripts/shots.mjs   # 개발 서버를 켠 채로 1440px와 390px 스크린샷
node scripts/demo-video.mjs   # 배포된 사이트를 훑는 약 1분짜리 시연 영상 녹화
```

## 폴더 구조

```
src/app/                  화면. 첫 화면, projects/케이스 세 개, not-found
src/components/           공용 부품. CasePage가 케이스 여섯 칸 형식을 정한다
src/content/profile.ts    소개, 단어, 대표 역량, 이력, 지원용으로 다시 만든 예
src/content/cases.ts      대표 케이스 세 개
src/content/more-cases.ts 그 밖의 케이스 다섯 개
src/content/projects.ts   그 밖의 프로젝트 카드 아홉 개
src/assets/img/           이미지
docs/                     역량 매트릭스, 위임 로그, 화면 수정 기록, 최종 프로젝트 기획
prompts/                  사이트를 만들며 쓴 주요 프롬프트
scripts/shots.mjs         스크린샷 스크립트
```

## 문서

| 문서 | 무엇 |
|---|---|
| [brand.md](brand.md) | 한 줄 소개, 단어 3개, 대표 역량 3개, 말투 |
| [DESIGN.md](DESIGN.md) | 색, 글꼴, 글자 크기, 여백, 하지 말 것 |
| [docs/역량매트릭스.md](docs/역량매트릭스.md) | 타겟 공고 5개와 역량 판정 |
| [docs/최종프로젝트/기획.md](docs/최종프로젝트/기획.md) | 최종 프로젝트(명근 AI 챗봇) 기획 1장 |
| [docs/최종프로젝트/기술선택기록.md](docs/최종프로젝트/기술선택기록.md) | 기술 선택 열 항목의 기본안, 대체안, 선택 |
| [docs/위임로그/차명근.md](docs/위임로그/차명근.md) | AI에게 맡긴 일을 확인해 고친 기록 |
| [docs/화면수정기록.md](docs/화면수정기록.md) | 스크린샷으로 확인해 고친 전후 |
| [docs/30초테스트.md](docs/30초테스트.md) | 첫 화면 30초 테스트 결과와 바꿀 것 |
| [docs/제출서.md](docs/제출서.md) | 캠프 3차 제출서 |
| [prompts/](prompts/) | 사이트를 만들며 쓴 주요 프롬프트 |
| [CLAUDE.md](CLAUDE.md) | AI 코딩 도구가 지키는 규칙 |
