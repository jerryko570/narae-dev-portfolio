import Link from 'next/link'
import { profile, story, principles } from '@/content/profile'
import { projects } from '@/content/projects'
import { cases } from '@/content/troubleshooting'
import { experience, education, awards, skills, githubStats } from '@/content/career'
import { Section, Tag } from '@/components/Section'
import { ProjectCard } from '@/components/ProjectCard'
import { CaseRow } from '@/components/CaseCard'
import { GrowthHeatmap } from '@/components/GrowthHeatmap'
import { GitHubCalendarClient } from '@/components/GitHubCalendarClient'

export default function Home() {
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

      {/* Troubleshooting */}
      <Section
        id="troubleshooting"
        index="03"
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
        index="04"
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
      <Section id="github" index="05" label="github" title="GitHub 활동">
        <div className="overflow-x-auto rounded-xl border border-line bg-surface p-5">
          <GitHubCalendarClient username={profile.githubUser} />
        </div>
        <div className="mt-4 rounded-xl border border-line bg-surface p-5">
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
      </Section>

      {/* Career */}
      <Section id="career" index="06" label="career" title="경력">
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
