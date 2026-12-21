# 차명근 포트폴리오 (캠프 3차, 4차)

원티드 AI 네이티브 커리어 캠프 3차, 4차 제출용 포트폴리오 사이트입니다.

사이트: https://camp-portfolio-phi.vercel.app

기획부터 출시까지 끝까지 만듭니다.
화면과 서버를 함께 만드는 개발자 차명근입니다.

## 지금 상태

- 첫 화면, 프로젝트 카드 네 칸, 소개, 연락, 없는 주소 화면이 있습니다.
- 케이스 세 개(이매진아레나, 스노우볼 꾸미기, 누가할래)는 문제, 내 역할과 판단, 과정, 결과, 배운 점, 링크 여섯 칸을 모두 채웠습니다.
- 배포 주소: https://camp-portfolio-phi.vercel.app
- main 브랜치에 푸시하면 Vercel이 자동으로 다시 배포합니다.

## 실행

Node.js 20 이상이 필요합니다.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
node scripts/shots.mjs   # 개발 서버를 켠 채로 1440px와 390px 스크린샷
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
| [prompts/](prompts/) | 사이트를 만들며 쓴 주요 프롬프트 |
| [CLAUDE.md](CLAUDE.md) | AI 코딩 도구가 지키는 규칙 |

만든 방법과 AI 사용 지도는 제출 전에 이 문서에 더합니다.
