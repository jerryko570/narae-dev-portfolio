import { axes, weekly, type Move } from '@/content/growth'

function cell(move: Move) {
  if (move === null) return { cls: 'bg-transparent text-dim/60', text: '·', title: '측정 전' }
  if (move === 'top') return { cls: 'bg-info/15 text-info', text: '★', title: '최상 유지' }
  if (move === 2) return { cls: 'bg-accent/55 text-bg font-semibold', text: '↑↑', title: '크게 상승' }
  if (move === 1) return { cls: 'bg-accent/25 text-accent', text: '↑', title: '상승' }
  if (move === 0.5) return { cls: 'bg-accent/10 text-accent/80', text: '↗', title: '조금 상승' }
  return { cls: 'bg-raised text-dim', text: '→', title: '유지' }
}

export function GrowthHeatmap({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-surface">
      <table className="w-full min-w-[640px] border-collapse text-sm">
        <caption className="sr-only">주간 체크별 8개 축의 변화</caption>
        <thead>
          <tr className="border-b border-line">
            <th scope="col" className="px-4 py-3 text-left font-mono text-xs font-normal text-dim">
              axis \ week
            </th>
            {weekly.map((w) => (
              <th key={w.date} scope="col" className="px-1 py-3 font-mono text-xs font-normal text-muted" title={w.title}>
                {w.date}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {axes.map((a, i) => (
            <tr key={a.key} className={a.group === 'target' && axes[i - 1]?.group === 'base' ? 'border-t border-line' : ''}>
              <th scope="row" className="px-4 py-1.5 text-left font-normal">
                <span className="text-fg/90">{a.label}</span>
                {!compact && <span className="ml-2 hidden text-xs text-dim lg:inline">{a.desc}</span>}
              </th>
              {weekly.map((w) => {
                const c = cell(w.moves[a.key])
                return (
                  <td key={w.date} className="px-1 py-1.5">
                    <span
                      title={`${a.label} · ${w.date} · ${c.title}`}
                      className={`mx-auto flex h-8 w-full min-w-10 items-center justify-center rounded font-mono text-xs ${c.cls}`}
                    >
                      {c.text}
                    </span>
                  </td>
                )
              })}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-line px-4 py-3 font-mono text-[11px] text-dim">
        <span><span className="text-accent">↑↑</span> 크게 상승</span>
        <span><span className="text-accent">↑</span> 상승</span>
        <span><span className="text-accent/80">↗</span> 조금 상승</span>
        <span>→ 유지</span>
        <span><span className="text-info">★</span> 최상 유지</span>
        <span>· 측정 전 (⑥⑦⑧은 11.06 추가)</span>
      </div>
    </div>
  )
}
