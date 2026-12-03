import type { Project } from '@/content/projects'
import { Tag } from './Section'

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { title, summary, period, kind, team, stack, links, highlights, featured } = project
  return (
    <article
      className={`group flex min-w-0 flex-col rounded-xl border bg-surface p-6 transition-colors hover:border-dim ${
        featured ? 'border-accent/30' : 'border-line'
      } ${featured || wide ? 'md:col-span-2' : ''}`}
    >
      <div className="flex flex-wrap items-center gap-2">
        <Tag tone={kind === 'solo' ? 'accent' : 'info'}>{kind === 'solo' ? 'solo' : 'team'}</Tag>
        <span className="font-mono text-xs text-dim">{period}</span>
      </div>
      <h3 className="mt-4 text-xl font-semibold text-fg">{title}</h3>
      <p className="mt-1.5 text-[15px] leading-7 text-muted">{summary}</p>
      <p className="mt-3 text-sm text-dim">{team}</p>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {stack.map((s) => (
          <li key={s}>
            <Tag>{s}</Tag>
          </li>
        ))}
      </ul>

      <details className="mt-5 border-t border-line pt-4" open={featured}>
        <summary className="cursor-pointer font-mono text-xs text-muted transition-colors hover:text-fg">
          <span className="text-accent">▸</span> 한 일 {highlights.length}가지
        </summary>
        <ul className="mt-3 space-y-2.5">
          {highlights.map((h) => (
            <li key={h} className="flex gap-2.5 text-sm leading-6 text-fg/85">
              <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden />
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </details>

      <div className="mt-auto flex gap-4 pt-5 font-mono text-xs">
        {links.github && (
          <a href={links.github} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
            code ↗
          </a>
        )}
        {links.demo && (
          <a href={links.demo} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
            live ↗
          </a>
        )}
      </div>
    </article>
  )
}
