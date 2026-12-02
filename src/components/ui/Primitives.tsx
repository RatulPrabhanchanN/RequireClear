import { useRef, useState, type ReactNode, type MouseEvent } from 'react'
import { Search, Inbox } from 'lucide-react'

export function TiltCard({ children, className = '', disabled = false }: { children: ReactNode; className?: string; disabled?: boolean }) {
  const ref = useRef<HTMLDivElement>(null)
  const [transform, setTransform] = useState('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)')

  function move(e: MouseEvent<HTMLDivElement>) {
    if (disabled || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width - 0.5
    const y = (e.clientY - r.top) / r.height - 0.5
    setTransform(`perspective(1000px) rotateX(${(-y * 2.5).toFixed(2)}deg) rotateY(${(x * 2.5).toFixed(2)}deg) translateZ(2px)`)
  }

  return (
    <div
      ref={ref}
      onMouseMove={move}
      onMouseLeave={() => setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) translateZ(0)')}
      style={{ transform, transition: 'transform 180ms ease-out' }}
      className={`tilt ${className}`}
    >
      {children}
    </div>
  )
}

export function Card({
  children,
  className = '',
  glass = false,
  tilt = false,
}: {
  children: ReactNode
  className?: string
  glass?: boolean
  tilt?: boolean
}) {
  const cls = `${
    glass
      ? 'glass'
      : 'bg-[#0d162a]/90 border border-line shadow-card'
  } rounded-2xl transition-all duration-200 ${className}`

  return tilt ? <TiltCard className={cls}>{children}</TiltCard> : <div className={cls}>{children}</div>
}

export function CardHeader({
  title,
  subtitle,
  action,
}: {
  title: string
  subtitle?: string
  action?: ReactNode
}) {
  return (
    <div className="flex items-start justify-between gap-4 border-b border-line px-5 py-4 bg-surface/40">
      <div>
        <h3 className="text-sm font-bold text-white tracking-tight">{title}</h3>
        {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
      </div>
      {action}
    </div>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow?: string
  title: string
  description?: string
  action?: ReactNode
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        {eyebrow && (
          <div className="mb-2.5 inline-flex items-center gap-2 rounded-md bg-cyan-500/[0.1] border border-cyan-500/25 px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            <p className="font-mono text-[10px] uppercase font-bold tracking-[0.16em] text-cyan-300">
              {eyebrow}
            </p>
          </div>
        )}
        <h1 className="text-3xl font-extrabold tracking-tight text-white md:text-4xl">
          {title}
        </h1>
        {description && (
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-muted">
            {description}
          </p>
        )}
      </div>
      {action}
    </div>
  )
}

export function SearchInput({
  value,
  onChange,
  placeholder = 'Search…',
  className = '',
}: {
  value: string
  onChange: (v: string) => void
  placeholder?: string
  className?: string
}) {
  return (
    <div className={`relative ${className}`}>
      <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
      <input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-line bg-surface2/80 px-3.5 py-2.5 pl-10 text-xs font-medium text-ink placeholder:text-faint outline-none transition focus:border-cyan-500/50 focus:bg-surface2 focus:ring-2 focus:ring-cyan-500/20"
      />
    </div>
  )
}

export function EmptyState({
  title,
  description,
  icon,
}: {
  title: string
  description: string
  icon?: ReactNode
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-cyan-500/25 bg-cyan-500/[0.08] text-cyan-400 shadow-[0_0_20px_rgba(6,182,212,0.1)]">
        {icon ?? <Inbox className="h-5 w-5" />}
      </div>
      <p className="text-sm font-bold text-white">{title}</p>
      <p className="mt-1.5 max-w-sm text-xs leading-5 text-muted">{description}</p>
    </div>
  )
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="rounded-md border border-line bg-surface px-1.5 py-0.5 font-mono text-[10px] text-cyan-300/80">
      {children}
    </kbd>
  )
}

export function SectionLabel({ children }: { children: ReactNode }) {
  return (
    <p className="font-mono text-[11px] uppercase font-bold tracking-[0.16em] text-cyan-400/90">
      {children}
    </p>
  )
}
