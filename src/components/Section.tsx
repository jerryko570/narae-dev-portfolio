export function Section({
  id,
  index,
  label,
  title,
  description,
  children,
}: {
  id?: string
  index: string
  label: string
  title: string
  description?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className="mx-auto max-w-5xl scroll-mt-20 px-5 pt-24">
      <p className="font-mono text-xs text-accent">
        <span className="text-dim">{index} /</span> {label}
      </p>
      <h2 className="mt-3 text-2xl font-semibold tracking-tight text-fg sm:text-3xl">{title}</h2>
      {description && <p className="mt-3 max-w-2xl text-[15px] leading-7 text-muted">{description}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}

export function Tag({ children, tone = 'default' }: { children: React.ReactNode; tone?: 'default' | 'accent' | 'warn' | 'info' }) {
  const tones = {
    default: 'border-line text-muted',
    accent: 'border-accent/40 text-accent',
    warn: 'border-warn/40 text-warn',
    info: 'border-info/40 text-info',
  }
  return (
    <span className={`inline-flex items-center rounded border px-2 py-0.5 font-mono text-[11px] leading-5 ${tones[tone]}`}>
      {children}
    </span>
  )
}
