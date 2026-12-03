export type Project = {
  slug: string
  title: string
  summary: string
  period: string
  kind: 'solo' | 'team'
  team: string
  stack: string[]
  links: { github?: string; demo?: string }
  highlights: string[]
  featured?: boolean
}

export const projects: Project[] = [
  {
    slug: 'butter-weather-shop',
    title: 'Butter Weather Shop',
    summary: '핸드메이드 악세사리 글로벌 커머스 — 기획·디자인·개발을 혼자 0에서 1까지',
    period: '26.04 — 진행 중',
    kind: 'solo',
    team: '1인 (기획·디자인·개발)',
    stack: ['Next.js 16', 'TypeScript', 'Tailwind CSS v4', 'TanStack Query', 'Zustand', 'Supabase', 'PortOne'],
    links: {
      github: 'https://github.com/jerryko570/butter-weather-shop',
      demo: 'https://butter-weather-shop.vercel.app',
    },
    highlights: [
      '서버 상태(TanStack Query)와 클라이언트 상태(Zustand)를 나눠 장바구니와 주문의 데이터 흐름을 설계했습니다.',
      '주문 생성 흐름(useMutation → Route Handler → service)을 구현하고, 에러 메시지가 service → route → hook → 화면까지 전달되도록 설계해 사용자용 메시지와 서버 로그를 분리했습니다.',
      '주문 요청의 POST 500 에러를 터미널 로그로 추적해 원인(인증되지 않은 요청)을 찾아 해결했고, 첫 주문을 DB에 저장했습니다.',
      '장바구니 버튼의 불필요한 리렌더를 측정으로 확인했고, Zustand 셀렉터로 개선을 진행하고 있습니다(측정 → 개선 → 재측정).',
      'Supabase 스키마를 읽고, 값을 누가 채우는지(사용자·서버·DB)를 기준으로 입력 타입과 출력 타입을 나눠 설계했습니다(DB는 학습 중).',
    ],
    featured: true,
  },
  {
    slug: 'portfolio-naraebot',
    title: '포트폴리오 · 나래봇',
    summary: '디자인 포트폴리오 사이트와 Claude API 기반 AI 어시스턴트',
    period: '26.03 — 26.07',
    kind: 'solo',
    team: '1인 (기획·디자인·개발) · 커밋 270건',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Claude API', 'Supabase'],
    links: {
      github: 'https://github.com/jerryko570/narae-ux-portfolio',
      demo: 'https://narae-ux-portfolio.vercel.app',
    },
    highlights: [
      'Claude API와 Next.js API Route로 포트폴리오 AI 어시스턴트(나래봇)를 구현하고, API 키는 서버에만 보관했습니다.',
      '스트리밍 응답으로 실시간 타이핑을 구현하고, 포트폴리오 내용을 지식베이스로 구성해 방문자가 대화로 경력을 탐색할 수 있게 했습니다.',
      '디자이너 시절 정리한 색·타이포·간격 규칙을 Tailwind로 옮겨, 디자인과 코드가 어긋나지 않게 했습니다.',
    ],
  },
  {
    slug: 'learning-blog',
    title: '학습 자동화 블로그',
    summary: 'RSS를 수집해 하루 한 편 학습 노트를 만드는 파이프라인',
    period: '25.09 — 운영 중',
    kind: 'solo',
    team: '1인',
    stack: ['Python', 'GitHub Actions', 'Claude Code', 'Figma'],
    links: {
      github: 'https://github.com/jerryko570/jerryko570.github.io',
      demo: 'https://jerryko570.github.io',
    },
    highlights: [
      'Figma, React, Vercel, Anthropic 공식 블로그 RSS를 Python 스크립트로 수집합니다.',
      'GitHub Actions와 Claude Code로 하루 한 편의 학습 노트를 자동 생성합니다(26.04~).',
      'Figma 시안 기반 썸네일을 자동 생성하고, 블로그 배포까지 연결했습니다.',
    ],
  },
  {
    slug: 'global-nomad',
    title: 'Global Nomad',
    summary: '판매자와 체험자 역할을 모두 지원하는 체험 상품 예약 플랫폼',
    period: '25.12 — 26.01',
    kind: 'team',
    team: '프론트엔드 4명 · 공통 컴포넌트, 예약 내역, 내 정보 담당',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS v4', 'TanStack Query', 'Radix UI'],
    links: { github: 'https://github.com/jerryko570/global-nomad' },
    highlights: [
      '공통 UI 컴포넌트(Badge, Input, Filter, Rating, Skeleton)를 구현하고, Tailwind v4 기반 타이포그래피 유틸리티를 정리했습니다.',
      '예약 내역 페이지와 모달 커스텀 훅을 구현하고, 예약 내역 API 연동과 무한스크롤 훅을 적용했습니다.',
      '내 정보 페이지의 UI·커스텀 훅·API 연동과 프로필 이미지 변경 로직을 구현했습니다.',
      'Windows와 macOS 간 폰트 렌더링 차이 문제를 해결했습니다.',
    ],
  },
  {
    slug: 'the-julge',
    title: 'TheJulge',
    summary: '아르바이트 매칭 서비스',
    period: '25.10 — 25.12',
    kind: 'team',
    team: '프론트엔드 3명 · 회원가입, 프로필, 신청 내역 담당',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Axios'],
    links: {
      github: 'https://github.com/jerryko570/the-julge',
      demo: 'https://the-julge-ekxw.vercel.app',
    },
    highlights: [
      '회원가입 기능과 페이지, 프로필 입력 폼과 유효성 검사 훅(useProfileForm), 프로필 API 연동, 신청 내역 리스트·페이지네이션을 구현했습니다.',
      '공통 컴포넌트(SearchInput, CardList, Skeleton)를 구현하고, 급여 계산 로직을 유틸로 분리하는 등 카드 UX를 개선했습니다.',
      'Axios 인스턴스와 에러 처리, localStorage 래핑을 설정하고 Tailwind 디자인 토큰을 정의했습니다.',
    ],
  },
  {
    slug: 'rolling',
    title: 'Rolling',
    summary: '롤링 페이퍼 서비스 — 디자이너로 설계하던 사용자 흐름을 처음 직접 구현',
    period: '25.09 — 25.10',
    kind: 'team',
    team: '프론트엔드 3명 · 메인, 리스트 페이지와 공통 컴포넌트 담당',
    stack: ['React', 'Vite', 'SCSS', 'React Router', 'Swiper'],
    links: {
      github: 'https://github.com/jerryko570/rolling-part2-team2',
      demo: 'https://rolling-19-2.vercel.app',
    },
    highlights: [
      'User Flow를 설계하고 사용자 경험 흐름을 구조화했습니다.',
      '공통 컴포넌트(Button, Header, RollingCard, RollingSlider, Toast)를 설계하고 구현했습니다.',
      '메인·리스트 페이지를 구현하고 라우트를 연결했으며, 모바일 반응형과 하단 플로팅 버튼을 적용했습니다.',
    ],
  },
]
