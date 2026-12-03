import type { Metadata } from 'next'
import { cases, statusLabel, type CaseStatus } from '@/content/troubleshooting'
import { CaseCard } from '@/components/CaseCard'
import { Section } from '@/components/Section'

export const metadata: Metadata = { title: '트러블슈팅 로그 — 이나래' }

const order: CaseStatus[] = ['solved', 'in-progress', 'planned']

export default function TroubleshootingPage() {
  return (
    <main>
      <Section
        index="ts"
        label="troubleshooting"
        title="트러블슈팅 로그"
        description="모든 케이스는 같은 순서로 기록합니다: 증상 → 가설 → 증거 → 원인 → 해결 → 결과. 일부러 만든 버그는 없고, 재현되기 전의 후보는 '재현 예정'으로 그대로 둡니다."
      >
        <ol className="mb-12 grid gap-px overflow-hidden rounded-xl border border-line bg-line font-mono text-xs sm:grid-cols-6">
          {['① 재현', '② 가설', '③ 증거', '④ 원인', '⑤ 수정', '⑥ 재측정'].map((s) => (
            <li key={s} className="bg-surface px-4 py-3 text-muted">{s}</li>
          ))}
        </ol>

        <div className="space-y-14">
          {order.map((status) => {
            const list = cases.filter((c) => c.status === status)
            if (!list.length) return null
            return (
              <div key={status}>
                <h3 className="mb-4 font-mono text-xs text-dim">
                  {statusLabel[status]} · {list.length}
                </h3>
                <div className="space-y-4">
                  {list.map((c) => (
                    <CaseCard key={c.id} c={c} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </Section>
    </main>
  )
}
