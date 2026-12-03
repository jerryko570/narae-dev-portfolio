import { profile } from '@/content/profile'

export function Footer() {
  return (
    <footer className="mt-24 border-t border-line print:hidden">
      <div className="mx-auto flex max-w-5xl flex-col gap-3 px-5 py-10 font-mono text-xs text-dim sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 {profile.nameEn} · Next.js · TypeScript · Tailwind CSS · Vercel</p>
        <div className="flex gap-5">
          <a className="hover:text-fg" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="hover:text-fg" href={profile.links.blog} target="_blank" rel="noreferrer">Blog</a>
          <a className="hover:text-fg" href={profile.links.design} target="_blank" rel="noreferrer">Design Portfolio</a>
        </div>
      </div>
    </footer>
  )
}
