export const experience = [
  {
    period: '2022.05 — 2024.08',
    company: '진저나인',
    role: 'UX 리서치 · UI 디자인',
    desc: '스몰스(반려동물 기록 앱) UI·UX 개편과 브랜드 톤 가이드 구축',
    points: [
      '앱스토어 리뷰 941건과 설문을 분석해 "기록하러 왔다가 진입 전에 이탈하는" 구조적 문제를 정의 (평균 체류 45초, 1주 이탈률 60%)',
      '기록 진입 3단계 → 1단계, 기록 작성 흐름과 꾸미기 바텀시트 재설계로 기록 전환율 15% → 32%',
    ],
  },
  {
    period: '2020.12 — 2022.04',
    company: '플랫비',
    role: 'UX 리서치 · UI 디자인',
    desc: '큐리(학생 참여형 수학 질문 앱) UX 개편과 스카이탭 신규 출시',
    points: [
      '설문으로 튜터 직접 답변 선호(50.1%)를 확인하고, 질문 진입 흐름을 4단계 → 2단계로 압축',
      '버튼 상태 규칙과 디자인 가이드를 정리하고, 모션 UI·출석 보상으로 재방문 동기 설계',
    ],
  },
  { period: '2019', company: '페이지크루', desc: 'QR 기반 서비스의 사용자 흐름, 경험 전반을 최적화' },
  { period: '2016 — 2019', company: '엠터치', desc: '리테일·BI·POS 중심의 복잡한 업무 도구 UX 재정립' },
  { period: '2015', company: '요쿠스', desc: '오디션 영상 플랫폼의 앱·웹 UX 설계' },
  { period: '2014', company: '페타비전', desc: '글로벌 iOS 앱 3종 디자인 (Gridplay · Vinema · Hardcover) — Gridplay Apple 아이폰 메인 피처드' },
  { period: '2013', company: '프리랜서', desc: '스타트업 로고와 브랜딩 프로젝트 수행' },
  { period: '2012 — 2013', company: '오리진나인', desc: '그래픽·캐릭터·웹 구축을 폭넓게 경험한 시기' },
]

export const education = [
  { period: '2025 — 2026', title: '코드잇 스프린트 프론트엔드 부트캠프', note: '수료 · 팀 프로젝트 3회' },
  { period: '~ 2012', title: '계원예술대학교 멀티미디어디자인과', note: '졸업' },
]

export const awards = [
  { year: '2014', title: 'Apple Featured · Best App Award', note: 'Gridplay — 아이폰 메인 피처드, 미국·태국 등 베스트 앱 선정' },
  { year: '2012', title: '&Award Digital AD 부문 수상', note: '삼성 갤럭시카메라 Facebook 프로모션' },
]

export const skills = [
  { group: 'Frontend', items: ['React', 'Next.js (App Router)', 'TypeScript', 'Tailwind CSS', 'TanStack Query', 'Zustand'] },
  { group: 'Backend / DB', note: '학습 중', items: ['Supabase (Postgres · Auth · Storage · RLS)', 'SQL 스키마 읽기'] },
  { group: 'Debugging', items: ['Chrome DevTools (Network · Console)', 'React DevTools', 'React Query DevTools'] },
  { group: 'AI', items: ['Claude API', 'Claude Code', 'GitHub Actions 자동화'] },
  { group: 'Design · Collab', items: ['Figma', 'Storybook', 'Git / GitHub (PR · 코드 리뷰)'] },
]

/** 2026-12-03 기준, 각 저장소의 전체 브랜치에서 본인 커밋 수 */
export const githubStats = [
  { repo: 'narae-ux-portfolio', label: '포트폴리오 · 나래봇', commits: 270 },
  { repo: 'jerryko570.github.io', label: '학습 블로그', commits: 197 },
  { repo: 'butter-weather-shop', label: 'Butter Weather Shop', commits: 162 },
  { repo: 'global-nomad', label: 'Global Nomad (팀)', commits: 29 },
  { repo: 'rolling-part2-team2', label: 'Rolling (팀)', commits: 21 },
  { repo: 'the-julge', label: 'TheJulge (팀)', commits: 17 },
]
