export function scoreTone(score: number): 'good' | 'warn' | 'bad' {
  if (score >= 75) return 'good'
  if (score >= 50) return 'warn'
  return 'bad'
}

const toneText: Record<string, string> = {
  good: 'text-emerald-400',
  warn: 'text-amber-400',
  bad: 'text-rose-400',
}

const toneBg: Record<string, string> = {
  good: 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]',
  warn: 'bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.3)]',
  bad: 'bg-rose-500 shadow-[0_0_10px_rgba(244,63,94,0.3)]',
}

const toneGradients: Record<string, string> = {
  good: 'from-emerald-500 to-teal-400',
  warn: 'from-amber-500 to-orange-400',
  bad: 'from-rose-500 to-red-400',
}

export function ScoreNumeral({ score, size = 'md' }: { score: number; size?: 'sm' | 'md' | 'lg' }) {
  const tone = scoreTone(score)
  const sizes = { sm: 'text-2xl', md: 'text-4xl', lg: 'text-6xl font-black' }
  return (
    <span className={`font-sans font-extrabold ${sizes[size]} ${toneText[tone]} tabular-nums leading-none tracking-tight`}>
      {score}
    </span>
  )
}

export function ScoreBar({ label, value, description }: { label: string; value: number; description?: string }) {
  const tone = scoreTone(value)
  return (
    <div className="group">
      <div className="mb-2 flex items-baseline justify-between">
        <span className="text-xs font-semibold text-slate-200">{label}</span>
        <span className={`font-mono text-xs font-bold tabular-nums ${toneText[tone]}`}>{value}/100</span>
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-surface2 border border-line/60">
        <div
          className={`h-full origin-left rounded-full bg-gradient-to-r ${toneGradients[tone]} transition-all duration-500`}
          style={{ width: `${value}%` }}
        />
      </div>
      {description && <p className="mt-1.5 text-2xs leading-relaxed text-muted">{description}</p>}
    </div>
  )
}

export function ScoreDot({ score }: { score: number }) {
  const tone = scoreTone(score)
  return <span className={`inline-block h-2 w-2 shrink-0 rounded-full ${toneBg[tone]}`} />
}

export function InlineScore({ score }: { score: number }) {
  const tone = scoreTone(score)
  return (
    <span className={`inline-flex items-center gap-2 rounded-lg bg-surface2/60 border border-line px-2.5 py-0.5 font-mono text-xs font-bold tabular-nums ${toneText[tone]}`}>
      <ScoreDot score={score} />
      {score}
    </span>
  )
}
