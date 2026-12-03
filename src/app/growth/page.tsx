import type { Metadata } from 'next'
import { baseline, ratios, verdict, learningCurve, honestSignals, weekly } from '@/content/growth'
import { GrowthHeatmap } from '@/components/GrowthHeatmap'
import { Section } from '@/components/Section'

export const metadata: Metadata = { title: 'Growth Tracker — 이나래' }

const ratioParts = [
  { key: 'understand', label: '이해', cls: 'bg-info/70' },
  { key: 'typing', label: '백지 생산', cls: 'bg-accent/80' },
  { key: 'breadth', label: '넓이', cls: 'bg-warn/70' },
  { key: 'debug', label: '디버깅', cls: 'bg-fg/60' },
] as const

export default function GrowthPage() {
  return (
    <main>
      <Section
        index="gt"
        label="growth tracker"
        title="학습을 제품처럼 측정합니다"
        description="디자이너 시절 가장 큰 약점은 정량적 사고였습니다. 그래서 개발 공부를 시작하며 가장 먼저 제 학습을 측정하는 시스템을 만들었습니다. 매주 증거 한 줄로, 과장 없이 기록합니다."
      >
        <GrowthHeatmap />

        <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {weekly.map((w) => (
            <div key={w.date} className="rounded-lg border border-line bg-surface px-4 py-3">
              <p className="font-mono text-xs text-accent">{w.date}</p>
              <p className="mt-1 text-sm text-fg/85">{w.title}</p>
            </div>
          ))}
        </div>
      </Section>

      <Section index="01" label="baseline" title="기준선 — 2026.10.27" description="시작점을 냉정하게 못 박아야 변화가 보입니다.">
        <div className="overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-line text-left font-mono text-xs text-dim">
                <th className="px-5 py-3 font-normal">축</th>
                <th className="px-5 py-3 font-normal">수준</th>
                <th className="px-5 py-3 font-normal">증거</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-line">
              {baseline.map((b) => (
                <tr key={b.axis}>
                  <td className="whitespace-nowrap px-5 py-3 text-fg">{b.axis}</td>
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-accent">{b.level}</td>
                  <td className="px-5 py-3 leading-6 text-muted">{b.evidence}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section
        index="02"
        label="time allocation"
        title='"이해 >> 생산" 불균형을 좁히는 과정'
        description="이해형 학습자라 이해에 시간을 너무 많이 썼습니다. 매주 배분을 조정해 백지 생산과 넓이를 끌어올리고 있습니다."
      >
        <div className="space-y-4 rounded-xl border border-line bg-surface p-5">
          {ratios.map((r) => (
            <div key={r.date} className="grid items-center gap-2 sm:grid-cols-[120px_1fr] sm:gap-4">
              <p className="font-mono text-xs text-muted">{r.date}</p>
              <div className="flex h-7 overflow-hidden rounded-md bg-raised">
                {ratioParts.map((p) => {
                  const v = r[p.key]
                  if (!v) return null
                  return (
                    <span key={p.key} className={`flex items-center justify-center font-mono text-[11px] text-bg ${p.cls}`} style={{ width: `${v}%` }} title={`${p.label} ${v}%`}>
                      {v >= 10 ? v : ''}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
          <div className="flex flex-wrap gap-4 border-t border-line pt-4 font-mono text-[11px] text-muted">
            {ratioParts.map((p) => (
              <span key={p.key} className="flex items-center gap-1.5">
                <span className={`h-2.5 w-2.5 rounded-sm ${p.cls}`} aria-hidden />
                {p.label}
              </span>
            ))}
          </div>
        </div>
      </Section>

      <Section index="03" label="honest signals" title="진짜 성장 신호 3가지" description="기능마다 난이도가 달라서 '시간이 줄었다'만 보면 착시가 생깁니다. 그래서 이 세 가지를 같이 봅니다.">
        <div className="grid gap-4 md:grid-cols-3">
          {honestSignals.map((s, i) => (
            <div key={s.title} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{s.body}</p>
            </div>
          ))}
        </div>

        <div className="mt-6 overflow-x-auto rounded-xl border border-line bg-surface">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="border-b border-line text-left font-mono text-xs text-dim">
                <th className="px-5 py-3 font-normal">기능</th>
                <th className="px-5 py-3 font-normal">완성</th>
                <th className="px-5 py-3 font-normal">새 패턴</th>
                <th className="px-5 py-3 font-normal">AI 코치 개입</th>
                <th className="px-5 py-3 font-normal">막힘 → 회복</th>
              </tr>
            </thead>
            <tbody>
              {learningCurve.map((l) => (
                <tr key={l.feature}>
                  <td className="px-5 py-3 text-fg">
                    {l.feature} <span className="ml-1 font-mono text-[11px] text-accent">{l.note}</span>
                  </td>
                  <td className="whitespace-nowrap px-5 py-3 font-mono text-xs text-muted">{l.done}</td>
                  <td className="px-5 py-3 text-muted">{l.newPatterns}</td>
                  <td className="px-5 py-3 text-muted">{l.coach}</td>
                  <td className="px-5 py-3 text-muted">{l.recovery}</td>
                </tr>
              ))}
              <tr className="border-t border-line">
                <td colSpan={5} className="px-5 py-3 font-mono text-xs text-dim">다음 기능부터 이 줄과 나란히 비교합니다.</td>
              </tr>
            </tbody>
          </table>
        </div>
      </Section>

      <Section index="04" label="verdict" title={verdict.title}>
        <div className="rounded-xl border border-line bg-surface p-5">
          <div className="hidden grid-cols-6 pl-[150px] font-mono text-[11px] text-dim sm:grid">
            {verdict.scale.map((s) => (
              <span key={s}>{s}</span>
            ))}
          </div>
          <ul className="mt-3 space-y-5">
            {verdict.rows.map((r) => (
              <li key={r.label} className="grid gap-2 sm:grid-cols-[150px_1fr] sm:items-center">
                <p className="text-sm text-fg">{r.label}</p>
                <div>
                  <div className="relative h-2 rounded-full bg-raised">
                    <span className="absolute inset-y-0 left-0 rounded-full bg-accent/40" style={{ width: `${(r.position / 6) * 100}%` }} />
                    <span className="absolute top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-sm bg-accent" style={{ left: `${(r.position / 6) * 100}%` }} aria-hidden />
                  </div>
                  <p className="mt-2 text-xs text-muted">{r.note}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-line pt-5 text-sm leading-7 text-fg/85">{verdict.conclusion}</p>
        </div>
      </Section>
    </main>
  )
}
