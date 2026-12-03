export type Axis = { key: string; label: string; desc: string; group: 'base' | 'target' }

export const axes: Axis[] = [
  { key: 'concept', label: '① 개념·데이터 흐름', desc: '전체 흐름 추적, "왜?" 설계 사고', group: 'base' },
  { key: 'typing', label: '② 백지 생산', desc: '힌트 없이 코드 생산, 문법 함정 빈도', group: 'base' },
  { key: 'breadth', label: '③ 넓이', desc: '경험한 기능·패턴 종류 수', group: 'base' },
  { key: 'debug', label: '④ 디버깅', desc: 'DevTools·Network·이분 탐색', group: 'base' },
  { key: 'meta', label: '⑤ 메타인지', desc: '자가 점검, 막혔을 때 회복', group: 'base' },
  { key: 'solo', label: '⑥ 독립 디버깅', desc: '도움 없이 원인 추적·해결', group: 'target' },
  { key: 'arch', label: '⑦ 아키텍처', desc: '레이어 경계, 책임 분리, 트레이드오프', group: 'target' },
  { key: 'ops', label: '⑧ 프로덕션 운영', desc: '배포·로그·모니터링·보안', group: 'target' },
]

/** 2 = ↑↑, 1 = ↑, 0.5 = ↑(작게), 0 = → , 'top' = 최상 유지, null = 측정 전 */
export type Move = 2 | 1 | 0.5 | 0 | 'top' | null

export type WeeklyCheck = { date: string; title: string; moves: Record<string, Move> }

export const weekly: WeeklyCheck[] = [
  { date: '10.30', title: '첫 정식 체크', moves: { concept: 1, typing: 0, breadth: 0, debug: 0.5, meta: 'top', solo: null, arch: null, ops: null } },
  { date: '11.04', title: '생산 폭발 주간', moves: { concept: 1, typing: 1, breadth: 0, debug: 0, meta: 'top', solo: null, arch: null, ops: null } },
  { date: '11.09', title: '넓이 깨어난 주간', moves: { concept: 1, typing: 0, breadth: 2, debug: 1, meta: 'top', solo: 1, arch: 2, ops: 0.5 } },
  { date: '11.10', title: '디버깅 실전 전환', moves: { concept: 0, typing: 0, breadth: 1, debug: 2, meta: 'top', solo: 1, arch: 0, ops: 0.5 } },
  { date: '11.12', title: '백지 생산 돌파 시작', moves: { concept: 1, typing: 1, breadth: 1, debug: 2, meta: 'top', solo: 1, arch: 2, ops: 1 } },
  { date: '11.13', title: '쓰기 왕복 백지 완주', moves: { concept: 1, typing: 1, breadth: 1, debug: 0, meta: 'top', solo: 0.5, arch: 2, ops: 0 } },
  { date: '11.16', title: '첫 기능 세로 완성', moves: { concept: 1, typing: 0, breadth: 1, debug: 2, meta: 'top', solo: 2, arch: 1, ops: 1 } },
  { date: '12.01', title: '공백 후 복귀 복습', moves: { concept: 1, typing: 1, breadth: 0, debug: 0, meta: 'top', solo: 0, arch: 1, ops: 0 } },
]

export const baseline = [
  { axis: '① 개념·흐름', level: '2년차+', evidence: '생성 흐름(DB → 타입 → 훅 → route → service)을 스스로 다이어그램화하고 검증' },
  { axis: '② 백지 생산', level: '1년차 초반', evidence: '설계도가 있으면 전체를 치지만, 반복되는 문법 함정이 남아 있음' },
  { axis: '③ 넓이', level: '신입~1년차', evidence: '깊게 판 기능은 장바구니·상품 조회·주문 생성 3개' },
  { axis: '④ 디버깅', level: '1년차', evidence: 'git·husky·"상품 안 불러옴" 추적. DevTools 독립 디버깅은 아직' },
  { axis: '⑤ 메타인지', level: '최상', evidence: '"내 방식이 효율적인가" 자가 점검, 막혀도 포기하지 않고 다이어그램 완성' },
]

/** 학습 시간 배분 (%) — 이해 >> 생산 불균형을 좁히는 과정 */
export const ratios = [
  { date: '10.27 기준선', understand: 70, typing: 25, breadth: 5, debug: 0 },
  { date: '11.09', understand: 55, typing: 20, breadth: 25, debug: 0 },
  { date: '11.12', understand: 45, typing: 30, breadth: 25, debug: 0 },
  { date: '11.16', understand: 40, typing: 25, breadth: 25, debug: 10 },
  { date: '목표', understand: 40, typing: 35, breadth: 25, debug: 0 },
]

export const verdict = {
  title: '11월 냉정 평가 — "두 개의 나"가 따로 논다',
  rows: [
    { label: '생산 (②③)', position: 2, note: '참고 없이 혼자 기능 출시 기준 — 신입~주니어 초입' },
    { label: '이해 (①⑦)', position: 3.3, note: '"왜 이 구조인가" 기준 — 주니어 중반+' },
    { label: '메타인지 (⑤)', position: 4.2, note: '자가 회복, 실제 DB로 AI 설명 검증 4회' },
  ],
  scale: ['입문', '신입', '주니어 초', '주니어 중', '주니어 후', '시니어'],
  conclusion:
    '종합은 "주니어 초입". 이해와 메타인지가 앞선 불균형 프로필이라, 생산과 넓이가 따라오면 빠르게 올라갈 수 있는 체질. 지름길은 없고, 참고 코드 없이 만들기 + 새 패턴 늘리기가 유일한 레버.',
}

export const learningCurve = [
  {
    feature: '주문하기 (order)',
    done: '2026-11-16',
    newPatterns: '많음 — insert 2번, map 변환, 에러 체인, mutation',
    coach: '높음 — 괄호·조립 반복',
    recovery: '코드 조립은 느림 / 디버깅은 자력으로 빠름',
    note: 'baseline',
  },
]

export const honestSignals = [
  { title: '같은 난이도일 때 소요 시간 ↓', body: '기능마다 난이도가 달라 절대 시간만 보면 착시가 생긴다.' },
  { title: 'AI 코치 개입 횟수 ↓', body: '스스로 해낸 비율. 가장 정직한 지표로 삼는다.' },
  { title: '막힘 → 회복 시간 ↓', body: '막혀도 빨리 빠져나오는 힘.' },
]
