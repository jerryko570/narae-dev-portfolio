import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/content/projects'
import { Tag } from './Section'

export function ProjectCard({ project, wide = false }: { project: Project; wide?: boolean }) {
  const { slug, title, summary, period, kind, team, stack, links, image, featured, collab } = project
  const href = `/projects/${slug}`
  const row = (featured || wide) && image
  return (
    <article
      className={`group relative flex min-w-0 flex-col overflow-hidden rounded-xl border bg-surface transition-colors hover:border-dim ${
        featured ? 'border-accent/30' : 'border-line'
      } ${featured || wide ? 'md:col-span-2' : ''} ${row ? 'md:flex-row' : ''}`}
    >
      {image && (
        <Link
          href={href}
          className={`block shrink-0 overflow-hidden border-line bg-raised ${row ? 'aspect-[16/10] border-b md:aspect-auto md:w-1/2 md:border-b-0 md:border-r' : 'aspect-[16/10] border-b'}`}
          tabIndex={-1}
          aria-hidden
        >
          <Image
            src={image}
            alt=""
            width={1280}
            height={800}
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </Link>
      )}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2">
          <Tag tone={kind === 'solo' ? 'accent' : 'info'}>{kind}</Tag>
          <span className="font-mono text-xs text-dim">{period}</span>
          {collab.merged > 0 && <span className="font-mono text-xs text-dim">· PR {collab.merged}</span>}
        </div>
        <h3 className="mt-4 text-xl font-semibold text-fg">
          <Link href={href} className="after:absolute after:inset-0 hover:text-accent">
            {title}
          </Link>
        </h3>
        <p className="mt-1.5 text-[15px] leading-7 text-muted">{summary}</p>
        <p className="mt-3 text-sm text-dim">{team}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5">
          {stack.map((s) => (
            <li key={s}>
              <Tag>{s}</Tag>
            </li>
          ))}
        </ul>

        <div className="relative z-10 mt-auto flex flex-wrap gap-4 pt-6 font-mono text-xs">
          <Link href={href} className="text-accent hover:underline">
            상세 보기 →
          </Link>
          {links.demo && (
            <a href={links.demo} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
              live ↗
            </a>
          )}
          {links.github && (
            <a href={links.github} target="_blank" rel="noreferrer" className="text-muted transition-colors hover:text-accent">
              code ↗
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
