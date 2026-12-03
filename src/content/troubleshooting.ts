export type CaseStatus = 'solved' | 'in-progress' | 'planned'

export type Case = {
  id: string
  title: string
  date?: string
  status: CaseStatus
  axis: string
  project: string
  symptom: string
  hypothesis?: string
  evidence?: string[]
  cause?: string
  fix?: string[]
  result?: string
  learned?: string
  ai?: string
  next?: string
}

export const statusLabel: Record<CaseStatus, string> = {
  solved: '해결',
  'in-progress': '측정 중',
  planned: '재현 예정',
}

export const cases: Case[] = [
  {
    id: 'order-500',
    title: '주문 API POST 500 — 터미널 로그로 원인 찾기',
    date: '2026-11-16',
    status: 'solved',
    axis: '독립 디버깅',
    project: 'Butter Weather Shop',
    symptom: '장바구니에서 주문하기를 누르면 POST /api/orders 가 500을 돌려주고 주문이 저장되지 않았습니다.',
    hypothesis:
      '브라우저 콘솔에는 분석 도구(PostHog) 경고가 섞여 있었지만, 에러의 출처부터 확인하기로 했습니다. 500은 서버 쪽 문제이므로 브라우저가 아니라 서버 터미널을 먼저 봤습니다.',
    evidence: [
      'Network 탭: POST /api/orders → 500 확인',
      '서버 터미널: service 에서 던진 "로그인 필요" 에러 메시지 발견',
      '스택 트레이스로 service → route 로 이어지는 throw 경로를 읽음',
    ],
    cause: '로그인하지 않은 상태로 주문을 요청해, service 의 사용자 확인 단계에서 에러가 발생했습니다.',
    fix: [
      '로그인 후 재시도 → 첫 주문 DB 저장(201) 확인',
      '에러 메시지가 service → route → hook → 화면까지 전달되도록 배선',
      'instanceof 로 에러를 안전하게 꺼내고, 손님에게 보여줄 메시지와 서버 로그용 상세를 분리',
    ],
    result: '500 → 201',
    learned: '상태 코드로 범인의 위치(클라이언트·서버·DB)를 먼저 가르고, 에러는 출처부터 본다.',
    ai: '테스트용 로그인 계정 발급 1회 외에는 혼자 추적',
  },
  {
    id: 'create-roundtrip-trace',
    title: '생성 요청 왕복 추적 — 5개 지점에 로그 심기',
    date: '2026-11-10',
    status: 'solved',
    axis: '디버깅 연습',
    project: 'Butter Weather Shop',
    symptom: '구매 생성 요청이 화면 → route → service → DB → 다시 화면으로 어떻게 흐르는지 눈으로 확인한 적이 없었습니다.',
    evidence: [
      '클라이언트 1곳, 서버 3곳, 클라이언트 1곳에 console.log 를 심어 실행 순서를 확인',
      '입력 5칸이 DB를 거쳐 13칸으로 돌아오는 것을 실측',
    ],
    result: '13칸 중 서버와 DB가 채운 8칸을 식별',
    learned: '"그럴 것 같다"가 아니라 "내 눈으로 봤다". 로그의 위치는 곧 실행 타이밍이다.',
  },
  {
    id: 'cart-rerender',
    title: 'CartButton 불필요한 리렌더',
    date: '2026-11-10 ~',
    status: 'in-progress',
    axis: '성능',
    project: 'Butter Weather Shop',
    symptom: 'useCart 훅이 Zustand store 전체를 셀렉터 없이 구독하고 있어, 장바구니 서랍을 열기만 해도 숫자만 보여주는 CartButton 이 다시 그려지는 것으로 보입니다.',
    evidence: ['console.log 렌더 카운터로 불필요한 렌더 증거를 일부 확보'],
    next: 'React Profiler로 before 횟수 측정 → 필요한 값만 구독하는 셀렉터로 개선 → after 측정',
  },
  {
    id: 'client-price',
    title: '주문 금액을 브라우저 값으로 계산하는 문제',
    status: 'planned',
    axis: '보안 · 서버 검증',
    project: 'Butter Weather Shop',
    symptom: '주문 금액 계산에 localStorage 장바구니의 가격이 쓰이는 것으로 보입니다. 서버를 거치는 이유가 "돈 계산"인데 정작 가격은 브라우저를 믿고 있을 수 있습니다.',
    next: 'localStorage 가격을 조작한 뒤 주문 → DB의 total 값 확인 → 서버에서 상품 가격을 다시 조회하도록 수정',
  },
  {
    id: 'double-submit',
    title: '주문 버튼 연타 시 중복 주문',
    status: 'planned',
    axis: '디버깅',
    project: 'Butter Weather Shop',
    symptom: '주문 버튼에 진행 중 잠금이 없어, 느린 네트워크에서 연타하면 요청이 여러 번 나갈 수 있습니다.',
    next: 'Slow 3G 에서 연타 → 요청 수·DB 행 수 확인 → 버튼 잠금 + 서버 중복 방어',
  },
  {
    id: 'optimistic-toggle',
    title: '어드민 상품 공개 토글 — 낙관적 업데이트',
    status: 'planned',
    axis: '서버 상태',
    project: 'Butter Weather Shop',
    symptom: '공개/비공개 변경이 서버 응답과 재조회 뒤에야 화면에 반영됩니다. 장바구니(클라이언트 상태)와 달리 이건 서버 상태라 낙관적 업데이트가 의미 있는 곳입니다.',
    next: 'onMutate 로 캐시 선반영 → 실패 시 롤백(Offline 으로 직접 확인) → 체감 지연 ms 기록. 결제·주문에는 쓰지 않는 이유도 함께 정리',
  },
]
