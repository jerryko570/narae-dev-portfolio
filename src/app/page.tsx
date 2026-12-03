import Link from 'next/link'
import { profile, story, principles } from '@/content/profile'
import { projects, collabTotals } from '@/content/projects'
import { getLatestPosts } from '@/lib/blog'
import { cases } from '@/content/troubleshooting'
import { experience, education, awards, skills, githubStats } from '@/content/career'
import { Section, Tag } from '@/components/Section'
import { ProjectCard } from '@/components/ProjectCard'
import { CaseRow } from '@/components/CaseCard'
import { GrowthHeatmap } from '@/components/GrowthHeatmap'
import { GitHubCalendarClient } from '@/components/GitHubCalendarClient'

const workflow = [
  { step: 'Issue', body: '작업 단위를 이슈로 먼저 정의 (템플릿: feature · bug · refactor)' },
  { step: 'Branch', body: '이슈 번호가 들어간 브랜치 (feature/68/…)' },
  { step: 'Commit', body: '이모지 컨벤션 + commitlint · husky · lint-staged 자동 검사' },
  { step: 'PR', body: 'PR 템플릿: 작업 내용 · 변경 타입 · 셀프 체크리스트' },
  { step: 'Review', body: '팀 프로젝트에서 팀원 PR 리뷰, 혼자서도 PR 단위로 머지' },
]

export default async function Home() {
  const posts = await getLatestPosts(4)
  const solved = cases.filter((c) => c.status === 'solved').length
  const maxCommits = Math.max(...githubStats.map((g) => g.commits))
  const totalCommits = githubStats.reduce((s, g) => s + g.commits, 0)

  return (
    <main>
      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="grid-bg pointer-events-none absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-5xl px-5 pb-10 pt-20 sm:pt-28">
          <p className="font-mono text-xs text-muted">
            <span className="text-accent">$</span> whoami
          </p>
          <h1 className="mt-5 text-4xl font-semibold leading-tight tracking-tight text-fg sm:text-6xl">
            {profile.name}
            <span className="ml-3 align-middle font-mono text-base font-normal text-accent sm:text-lg">{profile.role}</span>
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-fg/90 sm:text-2xl">
            {profile.headline[0]}
            <br />
            {profile.headline[1]}
            <span className="caret ml-1 text-accent">_</span>
          </p>
          <p className="mt-6 max-w-2xl text-[15px] leading-7 text-muted">{profile.summary}</p>

          <div className="mt-8 flex flex-wrap gap-3 font-mono text-xs">
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="rounded-md bg-accent px-4 py-2.5 font-medium text-bg transition-opacity hover:opacity-90">
              GitHub ↗
            </a>
            <Link href="/resume" className="rounded-md border border-accent/40 px-4 py-2.5 text-accent transition-colors hover:border-accent">
              Resume →
            </Link>
            <a href={profile.links.design} target="_blank" rel="noreferrer" className="rounded-md border border-line px-4 py-2.5 text-fg transition-colors hover:border-dim">
              Design Portfolio ↗
            </a>
            <a href={profile.links.blog} target="_blank" rel="noreferrer" className="rounded-md border border-line px-4 py-2.5 text-fg transition-colors hover:border-dim">
              Blog ↗
            </a>
          </div>

          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-4">
            {[
              { k: '디자인 경력', v: '14년' },
              { k: '프로젝트', v: `${projects.length}개` },
              { k: '해결한 케이스', v: `${solved}건` },
              { k: '본인 커밋', v: `${totalCommits}+` },
            ].map((s) => (
              <div key={s.k} className="bg-surface px-5 py-4">
                <dt className="font-mono text-[11px] text-dim">{s.k}</dt>
                <dd className="mt-1 text-2xl font-semibold text-fg">{s.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* About */}
      <Section id="about" index="01" label="about" title="감각으로 만들던 디자이너가, 측정하고 고치는 개발자가 되기까지">
        <ol className="relative space-y-8 border-l border-line pl-6">
          {story.map((s) => (
            <li key={s.title} className="relative">
              <span className="absolute -left-[29px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-bg bg-accent" aria-hidden />
              <p className="font-mono text-xs text-dim">{s.period}</p>
              <h3 className="mt-1 font-semibold text-fg">{s.title}</h3>
              <p className="mt-2 max-w-3xl text-[15px] leading-7 text-muted">{s.body}</p>
            </li>
          ))}
        </ol>

        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {principles.map((p, i) => (
            <div key={p.title} className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-accent">0{i + 1}</p>
              <h3 className="mt-2 font-semibold text-fg">{p.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Projects */}
      <Section id="projects" index="02" label="projects" title="프로젝트" description="혼자 0에서 1까지 만든 프로젝트와, 부트캠프 팀 프로젝트입니다. 기간과 커밋 수는 GitHub 기록 기준입니다.">
        <div className="grid gap-4 md:grid-cols-2">
          {projects.map((p, i) => (
            <ProjectCard
              key={p.slug}
              project={p}
              wide={i === projects.length - 1 && projects.filter((x) => !x.featured).length % 2 === 1}
            />
          ))}
        </div>
      </Section>

      {/* Collaboration */}
      <Section
        id="workflow"
        index="03"
        label="how i work"
        title="협업 방식"
        description="혼자 하는 프로젝트도 팀처럼 진행합니다. 이슈에서 시작해 PR로 끝나는 흐름을 모든 레포에서 같은 규칙으로 지킵니다."
      >
        <div className="grid gap-px overflow-hidden rounded-xl border border-line bg-line sm:grid-cols-3">
          {[
            { k: '머지된 PR', v: `${collabTotals.prs}건`, n: '6개 프로젝트 합계' },
            { k: '팀원 PR 리뷰', v: `${collabTotals.reviews}건`, n: 'Global Nomad · TheJulge · 포트폴리오' },
            { k: '팀 프로젝트', v: '3회', n: '프론트엔드 3~4명' },
          ].map((s) => (
            <div key={s.k} className="bg-surface px-5 py-4">
              <p className="font-mono text-[11px] text-dim">{s.k}</p>
              <p className="mt-1 text-2xl font-semibold text-fg">{s.v}</p>
              <p className="mt-1 text-xs text-muted">{s.n}</p>
            </div>
          ))}
        </div>
        <ol className="mt-4 grid gap-3 md:grid-cols-5">
          {workflow.map((w, i) => (
            <li key={w.step} className="rounded-xl border border-line bg-surface p-4">
              <p className="font-mono text-xs text-accent">
                {String(i + 1).padStart(2, '0')} {w.step}
              </p>
              <p className="mt-2 text-sm leading-6 text-muted">{w.body}</p>
            </li>
          ))}
        </ol>
        <p className="mt-3 font-mono text-[11px] text-dim">PR·리뷰 수는 GitHub 검색 기준 (2026.12)</p>
      </Section>

      {/* Troubleshooting */}
      <Section
        id="troubleshooting"
        index="04"
        label="troubleshooting"
        title="트러블슈팅 로그"
        description="버그를 만들지 않고, 실제 코드에서 찾아 증명합니다. 해결한 것과 진행 중인 것을 상태 그대로 공개합니다."
      >
        <div className="rounded-xl border border-line bg-surface/40 px-2 sm:px-3">
          {cases.map((c) => (
            <CaseRow key={c.id} c={c} />
          ))}
        </div>
        <Link href="/troubleshooting" className="mt-5 inline-block font-mono text-xs text-accent hover:underline">
          → 케이스 전체 보기 (증상 · 가설 · 증거 · 원인 · 해결)
        </Link>
      </Section>

      {/* Growth */}
      <Section
        id="growth"
        index="05"
        label="growth tracker"
        title="학습도 측정합니다"
        description="실력을 8개 축으로 나누고 기준선(10.27)을 잡은 뒤, 매주 증거 한 줄로 변화를 기록합니다. 가장 정직한 지표는 AI 코치 개입 횟수입니다."
      >
        <GrowthHeatmap compact />
        <Link href="/growth" className="mt-5 inline-block font-mono text-xs text-accent hover:underline">
          → 기준선 · 시간 배분 · 냉정 평가 보기
        </Link>
      </Section>

      {/* GitHub */}
      <Section id="github" index="06" label="github" title="GitHub 활동 · 최근 학습 글">
        <div className="overflow-x-auto rounded-xl border border-line bg-surface p-5">
          <GitHubCalendarClient username={profile.githubUser} />
        </div>
        <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <div className="rounded-xl border border-line bg-surface p-5">
          <p className="font-mono text-xs text-dim">최근 학습 글 · 블로그 자동 연동</p>
          {posts.length > 0 ? (
            <ul className="mt-3 divide-y divide-line">
              {posts.map((post) => (
                <li key={post.url}>
                  <a href={post.url} target="_blank" rel="noreferrer" className="group block py-3">
                    <p className="flex items-center gap-2 font-mono text-[11px] text-dim">
                      <span>{post.date}</span>
                      {post.category && <span className="text-accent/80">{post.category}</span>}
                    </p>
                    <p className="mt-1 text-sm leading-6 text-fg/90 group-hover:text-accent">{post.title}</p>
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-3 text-sm text-muted">
              <a href={profile.links.blog} className="text-accent hover:underline">블로그에서 보기 ↗</a>
            </p>
          )}
        </div>
        <div className="rounded-xl border border-line bg-surface p-5">
          <p className="font-mono text-xs text-dim">본인 커밋 수 · 전체 브랜치 기준 (2026.12)</p>
          <ul className="mt-4 space-y-3">
            {githubStats.map((g) => (
              <li key={g.repo} className="grid grid-cols-[minmax(0,160px)_1fr_48px] items-center gap-3 text-sm">
                <a href={`https://github.com/${profile.githubUser}/${g.repo}`} target="_blank" rel="noreferrer" className="truncate text-fg/85 hover:text-accent">
                  {g.label}
                </a>
                <span className="h-2 rounded-full bg-raised">
                  <span className="block h-2 rounded-full bg-accent/70" style={{ width: `${(g.commits / maxCommits) * 100}%` }} />
                </span>
                <span className="text-right font-mono text-xs text-muted">{g.commits}</span>
              </li>
            ))}
          </ul>
        </div>
        </div>
      </Section>

      {/* Career */}
      <Section id="career" index="07" label="career" title="경력">
        <ol className="divide-y divide-line rounded-xl border border-line bg-surface">
          {experience.map((e) => (
            <li key={e.company} className="grid gap-2 p-5 sm:grid-cols-[150px_1fr] sm:gap-6">
              <p className="font-mono text-xs leading-6 text-dim">{e.period}</p>
              <div>
                <p className="text-fg">
                  <span className="font-semibold">{e.company}</span>
                  {e.role && <span className="ml-2 text-sm text-muted">{e.role}</span>}
                </p>
                <p className="mt-1 text-sm leading-6 text-muted">{e.desc}</p>
                {e.points && (
                  <ul className="mt-3 space-y-1.5">
                    {e.points.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-6 text-fg/85">
                        <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
                        <span>{p}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </li>
          ))}
        </ol>

        <div className="mt-10 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-line bg-surface p-5">
            <p className="font-mono text-xs text-accent">skills</p>
            <ul className="mt-4 space-y-4">
              {skills.map((s) => (
                <li key={s.group}>
                  <p className="text-sm font-semibold text-fg">
                    {s.group}
                    {s.note && <span className="ml-2"><Tag tone="warn">{s.note}</Tag></span>}
                  </p>
                  <p className="mt-1 text-sm leading-6 text-muted">{s.items.join(' · ')}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-4">
            <div className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-accent">education</p>
              <ul className="mt-4 space-y-3">
                {education.map((e) => (
                  <li key={e.title}>
                    <p className="text-sm font-semibold text-fg">{e.title}</p>
                    <p className="font-mono text-xs text-dim">{e.period} · {e.note}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-line bg-surface p-5">
              <p className="font-mono text-xs text-accent">awards</p>
              <ul className="mt-4 space-y-3">
                {awards.map((a) => (
                  <li key={a.title}>
                    <p className="text-sm font-semibold text-fg">{a.title}</p>
                    <p className="text-xs leading-5 text-dim">{a.year} · {a.note}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Section>
    </main>
  )
}
