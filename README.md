# narae-dev-portfolio

14년차 UI·UX 디자이너에서 프론트엔드 개발자로 전향한 이나래의 개발자 포트폴리오입니다.

- **/** — 소개, 프로젝트, 트러블슈팅 로그 요약, Growth Tracker, GitHub 활동, 경력
- **/troubleshooting** — 증상 → 가설 → 증거 → 원인 → 해결 → 결과 형식의 케이스 기록
- **/growth** — 학습을 8개 축으로 측정하는 Growth Tracker (주간 히트맵, 기준선, 시간 배분, 냉정 평가)

디자인 포트폴리오: https://narae-ux-portfolio.vercel.app

## Stack

Next.js 16 (App Router, 정적 생성) · TypeScript · Tailwind CSS v4 · Vercel

## 구조

```
src/
├── app/                 # 페이지 (/, /growth, /troubleshooting)
├── components/          # Section, ProjectCard, CaseCard, GrowthHeatmap ...
└── content/             # 모든 텍스트·데이터 (여기만 고치면 사이트가 바뀜)
    ├── profile.ts       # 소개, 링크, 서사
    ├── projects.ts      # 프로젝트
    ├── troubleshooting.ts # 트러블슈팅 케이스 (status: solved / in-progress / planned)
    ├── growth.ts        # Growth Tracker 주간 체크·기준선·배분
    └── career.ts        # 경력, 학력, 수상, 스킬, GitHub 커밋 수
```

### 케이스 추가하는 법

`src/content/troubleshooting.ts`의 `cases` 배열에 객체를 하나 추가합니다. 해결되면 `status`를 `'solved'`로 바꾸고 `result`(before → after)를 채웁니다.

## 실행

```bash
npm install
npm run dev
```
