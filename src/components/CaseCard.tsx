import type { Case } from '@/content/troubleshooting'
import { statusLabel } from '@/content/troubleshooting'
import { Tag } from './Section'

const tone = { solved: 'accent', 'in-progress': 'warn', planned: 'default' } as const

export function CaseRow({ c }: { c: Case }) {
  return (
    <a
      href={`/troubleshooting#${c.id}`}
      className="flex flex-col gap-2 border-b border-line py-4 transition-colors hover:bg-surface/60 sm:flex-row sm:items-center sm:gap-6 sm:px-3"
    >
      <span className="w-20 shrink-0">
        <Tag tone={tone[c.status]}>{statusLabel[c.status]}</Tag>
      </span>
      <span className="flex-1 text-[15px] text-fg">{c.title}</span>
      <span className="font-mono text-xs text-dim">{c.axis}</span>
      {c.result && <span className="font-mono text-xs text-accent">{c.result}</span>}
    </a>
  )
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="grid gap-1.5 sm:grid-cols-[96px_1fr] sm:gap-4">
      <dt className="font-mono text-xs leading-6 text-dim">{label}</dt>
      <dd className="text-sm leading-6 text-fg/85">{children}</dd>
    </div>
  )
}

function List({ items }: { items: string[] }) {
  return (
    <ul className="space-y-1">
      {items.map((i) => (
        <li key={i} className="flex gap-2">
          <span className="text-dim">—</span>
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}

export function CaseCard({ c }: { c: Case }) {
  return (
    <article id={c.id} className="scroll-mt-20 rounded-xl border border-line bg-surface p-6">
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone={tone[c.status]}>{statusLabel[c.status]}</Tag>
        <Tag>{c.axis}</Tag>
        <span className="font-mono text-xs text-dim">
          {c.project}
          {c.date && ` · ${c.date}`}
        </span>
      </div>
      <h3 className="mt-4 text-lg font-semibold text-fg">{c.title}</h3>
      <dl className="mt-5 space-y-4">
        <Block label="증상">{c.symptom}</Block>
        {c.hypothesis && <Block label="가설">{c.hypothesis}</Block>}
        {c.evidence && (
          <Block label="증거">
            <List items={c.evidence} />
          </Block>
        )}
        {c.cause && <Block label="원인">{c.cause}</Block>}
        {c.fix && (
          <Block label="해결">
            <List items={c.fix} />
          </Block>
        )}
        {c.result && (
          <Block label="결과">
            <span className="font-mono text-accent">{c.result}</span>
          </Block>
        )}
        {c.learned && <Block label="배운 것">{c.learned}</Block>}
        {c.ai && <Block label="AI 개입">{c.ai}</Block>}
        {c.next && <Block label="다음 단계">{c.next}</Block>}
      </dl>
    </article>
  )
}
