import type { Metadata } from 'next'
import { profile } from '@/content/profile'
import { projects } from '@/content/projects'
import { experience, education, awards, skills } from '@/content/career'
import { PrintButton } from '@/components/PrintButton'

export const metadata: Metadata = { title: '이력서 — 이나래 (Frontend Developer)' }

const intro = [
  '14년 동안 웹·모바일 서비스를 디자인하며 Apple 피처드 앱부터 B2B 업무 도구까지 다양한 도메인을 경험했습니다. 하지만 런칭한 서비스들이 오래 살아남지 못하는 것을 보며, 화면 뒤에서 무엇이 문제인지 직접 분석하고 고칠 수 있는 개발자로 전향했습니다.',
  '지금은 Next.js와 TypeScript로 1인 커머스를 만들고 있습니다. 버그와 성능 문제는 AI와 함께 분석하되, 로그와 Network 탭, 실제 저장된 데이터로 직접 검증해 결론을 냅니다. 또 제 학습을 8개 축으로 측정하는 Growth Tracker를 만들어, AI 개입 횟수를 줄이는 방향으로 매주 학습을 조정하고 있습니다.',
  '디자이너로서 사용자의 불편을 먼저 발견하고, 개발자로서 그 원인을 끝까지 추적해 해결하는 프론트엔드 개발자가 되겠습니다.',
]

function Heading({ children }: { children: React.ReactNode }) {
  return <h2 className="mb-4 border-b border-neutral-300 pb-2 text-base font-bold text-neutral-900">{children}</h2>
}

function Row({ left, children }: { left: React.ReactNode; children: React.ReactNode }) {
  return (
    <div className="grid gap-1 py-3 sm:grid-cols-[110px_1fr] sm:gap-5 print:grid-cols-[110px_1fr] print:gap-5 [break-inside:avoid]">
      <p className="text-xs font-semibold leading-5 text-neutral-500">{left}</p>
      <div>{children}</div>
    </div>
  )
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 space-y-1">
      {items.map((i) => (
        <li key={i} className="flex gap-2 text-[13px] leading-6 text-neutral-700">
          <span className="mt-[11px] h-[3px] w-[3px] shrink-0 rounded-full bg-neutral-500" aria-hidden />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}

const short = (url: string) => url.replace(/^https?:\/\//, '').replace(/\/$/, '')

export default function ResumePage() {
  const site = 'https://narae-dev-portfolio.vercel.app'
  const links = [
    { k: 'Portfolio', v: site },
    { k: 'GitHub', v: profile.links.github },
    { k: 'Blog', v: profile.links.blog },
    { k: 'Design', v: profile.links.design },
  ]

  return (
    <main className="mx-auto max-w-[860px] px-5 pb-10 pt-10 print:max-w-none print:p-0">
      <div className="mb-5 flex items-center justify-between gap-4 print:hidden">
        <p className="font-mono text-xs text-muted">
          <span className="text-accent">$</span> cat resume.md
        </p>
        <PrintButton />
      </div>

      <article className="rounded-xl bg-white px-6 py-10 text-neutral-900 sm:px-12 print:rounded-none print:px-0 print:py-0">
        <header className="border-b border-neutral-300 pb-6">
          <h1 className="text-3xl font-bold">{profile.name}</h1>
          <p className="mt-2 text-[15px] leading-7 text-neutral-700">
            {profile.headline[0]} {profile.headline[1]}입니다.
          </p>
          <dl className="mt-4 grid gap-x-8 gap-y-1 text-[13px] sm:grid-cols-2 print:grid-cols-2">
            {links.map((l) => (
              <div key={l.k} className="flex gap-3">
                <dt className="w-16 shrink-0 font-semibold">{l.k}</dt>
                <dd>
                  <a href={l.v} className="text-neutral-700 underline decoration-neutral-300 underline-offset-2">
                    {short(l.v)}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </header>

        <section className="mt-8">
          <Heading>자기소개</Heading>
          <div className="space-y-2 text-[13px] leading-6 text-neutral-700">
            {intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <Heading>프로젝트</Heading>
          <div className="divide-y divide-neutral-200">
            {projects.map((p) => (
              <Row key={p.slug} left={p.period}>
                <p className="text-sm font-bold">
                  {p.title}
                  <span className="mx-2 font-normal text-neutral-300">|</span>
                  <span className="font-semibold">{p.summary}</span>
                </p>
                <p className="mt-1 text-xs leading-5 text-neutral-600">
                  <span className="font-semibold text-neutral-800">역할/구성</span> {p.team}
                </p>
                <p className="text-xs leading-5 text-neutral-600">
                  <span className="font-semibold text-neutral-800">사용 기술</span> {p.stack.join(', ')}
                </p>
                {(p.links.demo || p.links.github) && (
                  <p className="text-xs leading-5 text-neutral-600">
                    <span className="font-semibold text-neutral-800">링크</span>{' '}
                    {[p.links.demo, p.links.github].filter(Boolean).map((u, i) => (
                      <span key={u}>
                        {i > 0 && ' · '}
                        <a href={u} className="underline decoration-neutral-300 underline-offset-2">{short(u!)}</a>
                      </span>
                    ))}
                  </p>
                )}
                <Bullets items={p.highlights} />
              </Row>
            ))}
          </div>
        </section>

        <section className="mt-8">
          <Heading>업무 경험</Heading>
          <div className="divide-y divide-neutral-200">
            {experience.map((e) => (
              <Row key={e.company} left={e.period}>
                <p className="text-sm font-bold">
                  {e.company}
                  {e.role && (
                    <>
                      <span className="mx-2 font-normal text-neutral-300">|</span>
                      <span className="font-semibold">{e.role}</span>
                    </>
                  )}
                </p>
                <p className="mt-0.5 text-xs leading-5 text-neutral-600">{e.desc}</p>
                {e.points && <Bullets items={e.points} />}
              </Row>
            ))}
          </div>
        </section>

        <section className="mt-8 [break-inside:avoid]">
          <Heading>스킬</Heading>
          <ul className="space-y-1.5 text-[13px] leading-6">
            {skills.map((s) => (
              <li key={s.group}>
                <span className="font-semibold">{s.group}{s.note && ` (${s.note})`}:</span>{' '}
                <span className="text-neutral-700">{s.items.join(', ')}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-8 [break-inside:avoid]">
          <Heading>교육 · 학력</Heading>
          {education.map((e) => (
            <Row key={e.title} left={e.period}>
              <p className="text-sm font-bold">{e.title}</p>
              <p className="text-xs text-neutral-600">{e.note}</p>
            </Row>
          ))}
        </section>

        <section className="mt-8 [break-inside:avoid]">
          <Heading>수상</Heading>
          {awards.map((a) => (
            <Row key={a.title} left={a.year}>
              <p className="text-sm font-bold">{a.title}</p>
              <p className="text-xs text-neutral-600">{a.note}</p>
            </Row>
          ))}
        </section>
      </article>
    </main>
  )
}
