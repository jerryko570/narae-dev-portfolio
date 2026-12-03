export type Decision = { tech: string; reason: string }
export type FlowStep = { label: string; detail: string }

export type Project = {
  slug: string
  title: string
  summary: string
  period: string
  kind: 'solo' | 'team'
  team: string
  stack: string[]
  links: { github?: string; demo?: string }
  image?: string
  highlights: string[]
  featured?: boolean
  // ── 상세 페이지 ──
  overview: string
  decisions?: Decision[]
  flow?: { title: string; steps: FlowStep[]; note?: string }[]
  tree?: string
  collab: { prs: number; merged: number; reviews?: number; practices: string[] }
  caseIds?: string[]
  retro: { learned: string[]; next?: string[] }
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
    image: '/projects/butter-weather-shop.jpg',
    highlights: [
      '서버 상태(TanStack Query)와 클라이언트 상태(Zustand)를 나눠 장바구니와 주문의 데이터 흐름을 설계했습니다.',
      '주문 생성 흐름(useMutation → Route Handler → service)을 구현하고, 에러 메시지가 service → route → hook → 화면까지 전달되도록 설계해 사용자용 메시지와 서버 로그를 분리했습니다.',
      '주문 요청의 POST 500 에러를 터미널 로그로 추적해 원인(인증되지 않은 요청)을 찾아 해결했고, 첫 주문을 DB에 저장했습니다.',
      '장바구니 버튼의 불필요한 리렌더를 측정으로 확인했고, Zustand 셀렉터로 개선을 진행하고 있습니다(측정 → 개선 → 재측정).',
      'Supabase 스키마를 읽고, 값을 누가 채우는지(사용자·서버·DB)를 기준으로 입력 타입과 출력 타입을 나눠 설계했습니다(DB는 학습 중).',
    ],
    featured: true,
    overview:
      '디자이너인 제가 만든 키링·비즈 악세사리를 한국에서 먼저 팔고, 이후 해외로 넓히기 위한 커머스입니다. 상품 기획부터 DB 스키마, 결제 흐름까지 혼자 만들면서, AI에 맡기지 않고 코드를 직접 이해하며 운전하는 과정을 단계별 학습 로드맵과 Growth Tracker로 기록하고 있습니다.',
    decisions: [
      { tech: 'Next.js 16 (App Router)', reason: '상품 페이지는 서버에서 그려 검색 노출을 챙기고, 결제처럼 비밀키가 필요한 일은 Route Handler 안에 숨기기 위해 선택했습니다.' },
      { tech: 'Supabase', reason: 'Postgres·Auth·Storage·RLS를 혼자서도 운영할 수 있는 매니지드 백엔드입니다. 어드민(쓰기)과 쇼핑몰(읽기)이 같은 DB를 쓰고, 접근 권한은 RLS 정책으로 나눴습니다.' },
      { tech: 'TanStack Query + Zustand', reason: '서버에서 온 데이터(상품·주문)는 캐시와 재검증이 필요해 Query로, 장바구니·UI·언어처럼 브라우저에만 있는 상태는 Zustand(+persist)로 분리했습니다.' },
      { tech: 'PortOne', reason: '결제는 직접 짜지 않고 검증된 PG를 붙였습니다. 보안과 환불 리스크를 줄이고, 서버에서 결제를 다시 검증하는 흐름에 집중하기 위해서입니다.' },
    ],
    flow: [
      {
        title: '쓰기 — 주문 (돈 계산이 있어 서버를 거침)',
        steps: [
          { label: 'page', detail: 'CartDrawer에서 mutate(items)' },
          { label: 'hook', detail: 'useCreateOrder · useMutation' },
          { label: 'route', detail: 'POST Route Handler · 받기 → 확인 → 넘기기 → 결과' },
          { label: 'service', detail: 'createOrder · orders + order_items insert' },
          { label: 'DB', detail: 'Supabase Postgres (RLS)' },
        ],
        note: '에러는 반대 방향으로 service → route → hook → 화면까지 전달되고, 손님에게 보여줄 메시지와 서버 로그를 나눴습니다.',
      },
      {
        title: '쓰기 — 리뷰 (RLS로 충분해 바로 감)',
        steps: [
          { label: 'page', detail: 'ReviewForm에서 mutate' },
          { label: 'hook', detail: 'useMutation' },
          { label: 'DB', detail: 'supabase-js insert → RLS가 문지기' },
        ],
        note: '"보안 때문에 서버를 거친다"가 아니라, 리뷰도 RLS가 막고 있고 주문이 서버를 거치는 진짜 이유는 돈 계산이라는 점을 구분했습니다.',
      },
    ],
    tree: `src/
├── app/
│   ├── (shop)/          손님용 라우트 (홈 · 상품 목록 · 상세)
│   ├── admin/           어드민 (proxy로 보호) · 상품 CRUD
│   └── api/             Route Handlers (payments · purchases)
├── components/          layout · admin · ui (CVA)
├── lib/
│   ├── supabase/        client / server 분리
│   ├── queries/         TanStack Query 훅
│   └── i18n/            KR / EN 사전
├── store/               Zustand (cart · ui · locale)
├── hooks/               usePurchase · usePayment · useT
├── services/            payment · purchase
└── types/               입력 타입 ≠ 출력 타입`,
    collab: {
      prs: 28,
      merged: 26,
      practices: [
        '혼자 하는 프로젝트도 이슈 → 브랜치 → PR → 머지 순서로 진행',
        '이모지 커밋 컨벤션(✨Feature · 🐛Fix · ♻️Refactor …)과 PR 템플릿',
        'docs/study 에 흐름 지도·스키마·RLS·mutation 등 학습 노트를 코드 옆에 기록',
      ],
    },
    caseIds: ['order-500', 'create-roundtrip-trace', 'cart-rerender', 'client-price', 'double-submit', 'optimistic-toggle'],
    retro: {
      learned: [
        '첫 쓰기 기능(주문하기)을 화면까지 완성하는 데 여러 세션이 걸렸습니다. 이것을 baseline으로 두고 다음 기능과 비교합니다.',
        '"이해는 빠른데 손이 느리다"는 불균형을 지표로 발견했고, 이해 직후 백지 타이핑을 반복해 좁히고 있습니다.',
        '타입(Omit)과 service 코드가 촘촘히 연결된 것을 체감하며, 코드를 조각이 아니라 하나의 시스템으로 보게 됐습니다.',
      ],
      next: ['장바구니 리렌더 측정 → 개선 → 재측정', '주문 금액 서버 재계산, 버튼 연타 방어', '어드민 토글에 낙관적 업데이트', '테스트(Jest · RTL)'],
    },
  },
  {
    slug: 'portfolio-naraebot',
    title: '포트폴리오 · 나래봇',
    summary: '디자인 포트폴리오 사이트와 Claude API 기반 AI 어시스턴트',
    period: '26.03 — 26.07',
    kind: 'solo',
    team: '1인 (기획·디자인·개발) · 커밋 270건',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Claude API', 'Supabase', 'PostHog'],
    links: {
      github: 'https://github.com/jerryko570/narae-ux-portfolio',
      demo: 'https://narae-ux-portfolio.vercel.app',
    },
    image: '/projects/portfolio-naraebot.jpg',
    highlights: [
      'Claude API와 Next.js API Route로 포트폴리오 AI 어시스턴트(나래봇)를 구현하고, API 키는 서버에만 보관했습니다.',
      '스트리밍 응답으로 실시간 타이핑을 구현하고, 포트폴리오 내용을 지식베이스로 구성해 방문자가 대화로 경력을 탐색할 수 있게 했습니다.',
      '디자이너 시절 정리한 색·타이포·간격 규칙을 Tailwind로 옮겨, 디자인과 코드가 어긋나지 않게 했습니다.',
    ],
    overview:
      '디자인 포트폴리오를 읽기만 하는 페이지가 아니라, 방문자가 궁금한 것을 바로 물어볼 수 있는 사이트로 만들었습니다. 케이스 스터디(SMOLS · CURI)와 About 페이지, 그리고 제 경력을 학습한 AI 어시스턴트 "나래봇"을 직접 구현했습니다.',
    decisions: [
      { tech: 'Claude API + Route Handler', reason: 'API 키를 브라우저에 노출하지 않으려고 모든 호출을 서버(/api/chat)에서 처리하고, 답변은 스트리밍으로 흘려보내 기다림을 줄였습니다.' },
      { tech: '지식베이스 + 시스템 프롬프트', reason: '포트폴리오 내용을 지식베이스로 정리해 시스템 프롬프트에 넣었습니다. 채용공고(JD)가 입력되면 감지하는 로직도 따로 두었습니다.' },
      { tech: 'Supabase', reason: '답변마다 👍 / 👎 피드백을 받아 저장(/api/feedback)해, 봇의 답변 품질을 확인할 수 있게 했습니다.' },
      { tech: 'PostHog', reason: '방문자가 어떤 케이스를 보고 무엇을 묻는지 이벤트로 추적해, 디자이너 시절 약했던 정량 데이터를 직접 쌓았습니다.' },
    ],
    flow: [
      {
        title: '나래봇 대화 흐름',
        steps: [
          { label: 'chat UI', detail: '질문 입력' },
          { label: 'route', detail: 'POST /api/chat' },
          { label: 'prompt', detail: '시스템 프롬프트 + 지식베이스' },
          { label: 'Claude', detail: '스트리밍 응답' },
          { label: 'feedback', detail: '👍 / 👎 → Supabase' },
        ],
      },
    ],
    collab: {
      prs: 71,
      merged: 70,
      reviews: 8,
      practices: ['이슈 번호 기반 브랜치(feature/68/…)와 PR', 'commitlint + husky + lint-staged로 커밋 전 자동 검사', 'PR 템플릿에 변경 타입·셀프 체크리스트'],
    },
    retro: {
      learned: [
        '디자인 규칙(색·타이포·간격)을 Tailwind 토큰으로 옮기니, 디자인과 코드가 어긋날 틈이 줄었습니다.',
        'AI 기능은 "되게 만드는 것"보다 키 보호·스트리밍·피드백 수집 같은 주변 설계가 더 많은 일이라는 것을 배웠습니다.',
      ],
    },
  },
  {
    slug: 'learning-blog',
    title: '학습 자동화 블로그',
    summary: 'RSS를 수집해 하루 한 편 학습 노트를 만드는 파이프라인',
    period: '25.09 — 운영 중',
    kind: 'solo',
    team: '1인',
    stack: ['Python', 'GitHub Actions', 'Claude Code', 'Jekyll'],
    links: {
      github: 'https://github.com/jerryko570/jerryko570.github.io',
      demo: 'https://jerryko570.github.io',
    },
    image: '/projects/learning-blog.jpg',
    highlights: [
      'Figma, React, Vercel, Anthropic 등 공식 블로그 RSS를 Python 스크립트로 수집합니다.',
      'GitHub Actions와 Claude Code로 하루 한 편의 학습 노트를 자동 생성합니다(26.04~).',
      '카테고리 브랜드 색으로 썸네일을 자동 생성하고, 블로그 배포까지 연결했습니다.',
    ],
    overview:
      '디자인·프론트엔드·AI는 매일 새 소식이 쏟아집니다. 직접 찾아 읽는 시간을 줄이려고, 공식 블로그 글을 모아 학습 노트로 정리하고 배포까지 하는 과정을 자동화했습니다.',
    decisions: [
      { tech: '공식 블로그 RSS만', reason: '2차 소스(dev.to, Medium)는 빼고 공식 블로그만, 최근 60일 이내 글만 통과시켜 정보의 질을 지켰습니다.' },
      { tech: 'GitHub Actions (cron)', reason: '매일 정해진 시간에 실행되고, 카테고리를 4일 주기로 순환합니다. 순환 위치는 state.json에 저장해 다음 실행이 이어받습니다.' },
      { tech: 'Python 썸네일 생성', reason: '카테고리마다 브랜드 색과 폰트를 정해 썸네일을 코드로 만들어, 디자인 일관성을 자동으로 유지합니다.' },
    ],
    flow: [
      {
        title: '하루 한 편 파이프라인',
        steps: [
          { label: 'cron', detail: 'GitHub Actions 매일 실행' },
          { label: 'crawler', detail: '공식 RSS 수집 · 60일 필터' },
          { label: 'note', detail: 'Claude Code로 학습 노트 작성' },
          { label: 'thumbnail', detail: '브랜드 색 썸네일 생성' },
          { label: 'deploy', detail: 'commit → Pages 배포' },
        ],
      },
    ],
    collab: { prs: 0, merged: 0, practices: ['워크플로 2개(자동 생성 · 배포)로 역할 분리', '소스·카테고리 설정을 sources.yml로 분리해 코드 수정 없이 확장'] },
    retro: {
      learned: ['배우는 과정 자체를 시스템으로 만들면, 의지에 기대지 않고 꾸준함을 유지할 수 있다는 것을 배웠습니다.'],
    },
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
    overview:
      '체험 상품을 등록·판매하는 사람과 예약하는 사람을 모두 지원하는 플랫폼입니다. 부트캠프 마지막 팀 프로젝트로, 디자인 시스템 기반의 공통 컴포넌트를 먼저 만들고 그 위에 페이지를 쌓는 방식으로 협업했습니다.',
    collab: {
      prs: 27,
      merged: 27,
      reviews: 37,
      practices: ['이슈 번호가 들어간 PR 제목([✨ Feature/136] …)으로 작업 단위 추적', '팀원 PR 37건 리뷰', 'Swagger 스펙에 맞춰 API 요청 body 검증·수정'],
    },
    retro: {
      learned: [
        '공통 컴포넌트를 먼저 만들면 페이지 작업이 빨라지는 대신, 처음 설계(props·스타일 규칙)를 잘못 잡으면 모두가 영향을 받는다는 것을 경험했습니다.',
        '디자이너 시절 "컴포넌트 확장성"이라고만 듣던 말을 직접 props 설계로 체감했습니다.',
      ],
    },
  },
  {
    slug: 'the-julge',
    title: 'TheJulge',
    summary: '아르바이트 매칭 서비스',
    period: '25.10 — 25.12',
    kind: 'team',
    team: '프론트엔드 3명 · 회원가입, 프로필, 신청 내역 담당',
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Axios'],
    links: { github: 'https://github.com/jerryko570/the-julge' },
    highlights: [
      '회원가입 기능과 페이지, 프로필 입력 폼과 유효성 검사 훅(useProfileForm), 프로필 API 연동, 신청 내역 리스트·페이지네이션을 구현했습니다.',
      '공통 컴포넌트(SearchInput, CardList, Skeleton)를 구현하고, 급여 계산 로직을 유틸로 분리하는 등 카드 UX를 개선했습니다.',
      'Axios 인스턴스와 에러 처리, localStorage 래핑을 설정하고 Tailwind 디자인 토큰을 정의했습니다.',
    ],
    overview:
      '가게 사장님과 아르바이트생을 연결하는 매칭 서비스입니다. 사용자 상태(로그인 여부·프로필 유무)에 따라 화면이 달라지는 흐름을 맡아, 폼 검증부터 API 연동까지 구현했습니다.',
    collab: {
      prs: 19,
      merged: 17,
      reviews: 24,
      practices: ['팀원 PR 24건 리뷰', 'Axios 인스턴스와 에러 처리 규칙을 공통으로 정해 API 호출 방식 통일', 'Tailwind 디자인 토큰을 먼저 정의하고 컴포넌트에 적용'],
    },
    retro: {
      learned: ['폼 상태와 유효성 검사를 커스텀 훅으로 분리하면, 화면 코드는 보여주는 일에만 집중할 수 있다는 것을 배웠습니다.'],
    },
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
    image: '/projects/rolling.jpg',
    highlights: [
      'User Flow를 설계하고 사용자 경험 흐름을 구조화했습니다.',
      '공통 컴포넌트(Button, Header, RollingCard, RollingSlider, Toast)를 설계하고 구현했습니다.',
      '메인·리스트 페이지를 구현하고 라우트를 연결했으며, 모바일 반응형과 하단 플로팅 버튼을 적용했습니다.',
    ],
    overview:
      '누구나 로그인 없이 롤링 페이퍼를 만들고 메시지를 남길 수 있는 서비스입니다. 부트캠프 첫 팀 프로젝트로, 디자이너로서 그리던 사용자 흐름을 처음으로 직접 코드로 옮겼습니다.',
    collab: {
      prs: 19,
      merged: 18,
      practices: ['컴포넌트별 테스트 페이지를 만들어 단독으로 확인한 뒤 실제 페이지에 연결', '머지 충돌을 직접 해결하며 Git 협업 흐름을 익힘'],
    },
    retro: {
      learned: ['디자인 컴포넌트를 "재사용 가능한 코드 단위"로 나누는 기준을 처음 세워 봤습니다. 이후 프로젝트에서 공통 컴포넌트를 맡는 출발점이 됐습니다.'],
    },
  },
]

export const collabTotals = {
  prs: projects.reduce((s, p) => s + p.collab.merged, 0),
  reviews: projects.reduce((s, p) => s + (p.collab.reviews ?? 0), 0),
}
