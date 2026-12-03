import Link from 'next/link'
import { profile } from '@/content/profile'

const items = [
  { href: '/#projects', label: 'projects' },
  { href: '/troubleshooting', label: 'troubleshooting' },
  { href: '/growth', label: 'growth' },
  { href: '/#career', label: 'career' },
  { href: '/resume', label: 'resume' },
]

export function Nav() {
  return (
    <header className="sticky top-0 z-20 border-b border-line/70 bg-bg/80 backdrop-blur print:hidden">
      <nav className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-4 px-5">
        <Link href="/" className="shrink-0 font-mono text-sm text-fg">
          <span className="text-accent">~/</span>narae
        </Link>
        <ul className="flex min-w-0 items-center gap-4 overflow-x-auto font-mono text-xs text-muted [scrollbar-width:none] sm:gap-6">
          {items.map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="whitespace-nowrap transition-colors hover:text-fg">
                {item.label}
              </Link>
            </li>
          ))}
          <li>
            <a href={profile.links.github} target="_blank" rel="noreferrer" className="whitespace-nowrap transition-colors hover:text-accent">
              github ↗
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
