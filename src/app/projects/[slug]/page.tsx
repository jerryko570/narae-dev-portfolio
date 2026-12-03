import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { projects } from '@/content/projects'
import { cases } from '@/content/troubleshooting'
import { Tag } from '@/components/Section'
import { CaseRow } from '@/components/CaseCard'

type Params = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params
  const p = projects.find((x) => x.slug === slug)
  return p ? { title: `${p.title} — 이나래`, description: p.summary } : {}
}

function Block({ label, title, children }: { label: string; title: string; children: React.ReactNode }) {
  return (
    <section className="mt-16">
      <p className="font-mono text-xs text-accent">{label}</p>
      <h2 className="mt-2 text-xl font-semibold text-fg">{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

export default async function ProjectPage({ params }: Params) {
  const { slug } = await params
  const index = projects.findIndex((p) => p.slug === slug)
  if (index === -1) notFound()
  const p = projects[index]
  const related = cases.filter((c) => p.caseIds?.includes(c.id))
  const prev = projects[index - 1]
  const next = projects[index + 1]

  return (
    <main className="mx-auto max-w-4xl px-5 pt-14">
      <Link href="/#projects" className="font-mono text-xs text-muted hover:text-fg">
        ← projects
      </Link>

      <header className="mt-8">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={p.kind === 'solo' ? 'accent' : 'info'}>{p.kind}</Tag>
          <span className="font-mono text-xs text-dim">{p.period}</span>
        </div>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">{p.title}</h1>
        <p className="mt-3 text-lg leading-8 text-muted">{p.summary}</p>
        <p className="mt-2 text-sm text-dim">{p.team}</p>
        <ul className="mt-5 flex flex-wrap gap-1.5">
          {p.stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap gap-3 font-mono text-xs">
          {p.links.demo && (
            <a href={p.links.demo} target="_blank" rel="noreferrer" className="rounded-md bg-accent px-4 py-2.5 font-medium text-bg hover:opacity-90">
              Live ↗
            </a>
          )}
          {p.links.github && (
            <a href={p.links.github} target="_blank" rel="noreferrer" className="rounded-md border border-line px-4 py-2.5 text-fg hover:border-dim">
              Code ↗
            </a>
          )}
        </div>
      </header>

      {p.image && (
        <div className="mt-10 overflow-hidden rounded-xl border border-line bg-surface">
          <div className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden>
            <span className="h-2.5 w-2.5 rounded-full bg-raised" />
            <span className="h-2.5 w-2.5 rounded-full bg-raised" />
            <span className="h-2.5 w-2.5 rounded-full bg-raised" />
            <span className="ml-3 font-mono text-[11px] text-dim">{p.links.demo?.replace(/^https?:\/\//, '')}</span>
          </div>
          <Image src={p.image} alt={`${p.title} 메인 화면`} width={1280} height={800} className="h-auto w-full" priority />
        </div>
      )}

      <Block label="overview" title="개요">
        <p className="text-[15px] leading-8 text-fg/85">{p.overview}</p>
      </Block>

      <Block label="what i did" title="내가 한 일">
        <ul className="space-y-3">
          {p.highlights.map((h) => (
            <li key={h} className="flex gap-3 text-[15px] leading-7 text-fg/85">
              <span className="mt-3 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </Block>

      {p.decisions && (
        <Block label="why" title="기술 선택 이유">
          <div className="grid gap-4 sm:grid-cols-2">
            {p.decisions.map((d) => (
              <div key={d.tech} className="rounded-xl border border-line bg-surface p-5">
                <p className="font-mono text-sm text-accent">{d.tech}</p>
                <p className="mt-2 text-sm leading-6 text-muted">{d.reason}</p>
              </div>
            ))}
          </div>
        </Block>
      )}

      {p.flow && (
        <Block label="architecture" title="데이터 흐름">
          <div className="space-y-6">
            {p.flow.map((f) => (
              <div key={f.title} className="rounded-xl border border-line bg-surface p-5">
                <p className="text-sm font-semibold text-fg">{f.title}</p>
                <ol className="mt-4 flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch">
                  {f.steps.map((s, i) => (
                    <li key={s.label + i} className="flex items-center gap-2 sm:gap-2">
                      <div className="min-w-0 rounded-lg border border-line bg-raised px-3 py-2">
                        <p className="font-mono text-xs text-accent">{s.label}</p>
                        <p className="mt-0.5 text-xs leading-5 text-muted">{s.detail}</p>
                      </div>
                      {i < f.steps.length - 1 && (
                        <span className="font-mono text-dim" aria-hidden>
                          →
                        </span>
                      )}
                    </li>
                  ))}
                </ol>
                {f.note && <p className="mt-4 border-t border-line pt-4 text-sm leading-6 text-muted">{f.note}</p>}
              </div>
            ))}
          </div>
        </Block>
      )}

      {p.tree && (
        <Block label="structure" title="폴더 구조">
          <pre className="overflow-x-auto rounded-xl border border-line bg-surface p-5 font-mono text-xs leading-6 text-fg/85">{p.tree}</pre>
        </Block>
      )}

      <Block label="collaboration" title="협업 방식">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {[
            { k: '머지된 PR', v: p.collab.merged ? `${p.collab.merged}건` : '—' },
            { k: '전체 PR', v: p.collab.prs ? `${p.collab.prs}건` : '—' },
            { k: '코드 리뷰', v: p.collab.reviews ? `${p.collab.reviews}건` : '—' },
          ].map((s) => (
            <div key={s.k} className="bg-surface px-5 py-4">
              <dt className="font-mono text-[11px] text-dim">{s.k}</dt>
              <dd className="mt-1 text-xl font-semibold text-fg">{s.v}</dd>
            </div>
          ))}
        </dl>
        <ul className="mt-4 space-y-2">
          {p.collab.practices.map((c) => (
            <li key={c} className="flex gap-3 text-sm leading-6 text-fg/85">
              <span className="font-mono text-dim">—</span>
              <span>{c}</span>
            </li>
          ))}
        </ul>
        <p className="mt-3 font-mono text-[11px] text-dim">PR·리뷰 수는 GitHub 검색 기준 (2026.12)</p>
      </Block>

      {related.length > 0 && (
        <Block label="troubleshooting" title="이 프로젝트의 트러블슈팅">
          <div className="rounded-xl border border-line bg-surface/40 px-2 sm:px-3">
            {related.map((c) => (
              <CaseRow key={c.id} c={c} />
            ))}
          </div>
        </Block>
      )}

      <Block label="retrospective" title="회고">
        <ul className="space-y-3">
          {p.retro.learned.map((l) => (
            <li key={l} className="flex gap-3 text-[15px] leading-7 text-fg/85">
              <span className="font-mono text-accent">✓</span>
              <span>{l}</span>
            </li>
          ))}
        </ul>
        {p.retro.next && (
          <div className="mt-6 rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs text-warn">next</p>
            <ul className="mt-3 space-y-1.5">
              {p.retro.next.map((n) => (
                <li key={n} className="text-sm leading-6 text-muted">
                  ☐ {n}
                </li>
              ))}
            </ul>
          </div>
        )}
      </Block>

      <nav className="mt-20 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
        {prev ? (
          <Link href={`/projects/${prev.slug}`} className="rounded-xl border border-line p-5 hover:border-dim">
            <p className="font-mono text-xs text-dim">← 이전</p>
            <p className="mt-1 text-fg">{prev.title}</p>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link href={`/projects/${next.slug}`} className="rounded-xl border border-line p-5 text-right hover:border-dim">
            <p className="font-mono text-xs text-dim">다음 →</p>
            <p className="mt-1 text-fg">{next.title}</p>
          </Link>
        )}
      </nav>
    </main>
  )
}
