import type { ReactNode } from 'react'
import type { RequirementStatus, RequirementPriority, IssueSeverity, StoryStatus, TraceCoverageState } from '../../types'

function Dot({ className }: { className: string }) {
  return <span className={`h-1.5 w-1.5 rounded-full ${className}`} />
}

const base = 'inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 text-[11px] font-semibold tracking-wide transition-colors'

export function StatusBadge({ status }: { status: RequirementStatus }) {
  const map: Record<RequirementStatus, { label: string; cls: string; dot: string }> = {
    unreviewed: {
      label: 'Unreviewed',
      cls: 'border-line text-slate-400 bg-surface2/60',
      dot: 'bg-slate-500',
    },
    flagged: {
      label: 'Flagged',
      cls: 'border-bad/30 text-rose-400 bg-bad/10',
      dot: 'bg-rose-500 shadow-[0_0_8px_#f43f5e]',
    },
    improved: {
      label: 'Improved',
      cls: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
      dot: 'bg-cyan-400 shadow-[0_0_8px_#06b6d4]',
    },
    approved: {
      label: 'Approved',
      cls: 'border-good/30 text-emerald-300 bg-good/10',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]',
    },
  }
  const m = map[status] ?? map.unreviewed
  return (
    <span className={`${base} ${m.cls}`}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  )
}

export function PriorityBadge({ priority }: { priority: RequirementPriority }) {
  const map: Record<RequirementPriority, string> = {
    low: 'text-slate-400 border-line bg-surface2/60',
    medium: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/[0.08]',
    high: 'text-amber-300 border-warn/30 bg-warn/10',
    critical: 'text-rose-400 border-bad/30 bg-bad/10 font-bold',
  }
  return <span className={`${base} ${map[priority] ?? map.medium} capitalize`}>{priority}</span>
}

export function SeverityBadge({ severity }: { severity: IssueSeverity }) {
  const map: Record<IssueSeverity, { label: string; cls: string; dot: string }> = {
    critical: {
      label: 'Critical',
      cls: 'border-bad/30 text-rose-400 bg-bad/10 font-bold',
      dot: 'bg-rose-500 shadow-[0_0_8px_#f43f5e]',
    },
    warning: {
      label: 'Warning',
      cls: 'border-warn/30 text-amber-300 bg-warn/10',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]',
    },
    minor: {
      label: 'Minor',
      cls: 'border-line text-slate-400 bg-surface2/60',
      dot: 'bg-slate-500',
    },
  }
  const m = map[severity] ?? map.warning
  return (
    <span className={`${base} ${m.cls}`}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  )
}

export function StoryStatusBadge({ status }: { status: StoryStatus }) {
  const map: Record<StoryStatus, { label: string; cls: string; dot: string }> = {
    draft: {
      label: 'Draft',
      cls: 'border-line text-slate-400 bg-surface2/60',
      dot: 'bg-slate-500',
    },
    ready: {
      label: 'Ready',
      cls: 'border-cyan-500/30 text-cyan-300 bg-cyan-500/10',
      dot: 'bg-cyan-400 shadow-[0_0_8px_#06b6d4]',
    },
    'in-progress': {
      label: 'In progress',
      cls: 'border-warn/30 text-amber-300 bg-warn/10',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]',
    },
    done: {
      label: 'Done',
      cls: 'border-good/30 text-emerald-300 bg-good/10',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]',
    },
  }
  const m = map[status] ?? map.draft
  return (
    <span className={`${base} ${m.cls}`}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  )
}

export function CoverageBadge({ state }: { state: TraceCoverageState }) {
  const map: Record<TraceCoverageState, { label: string; cls: string; dot: string }> = {
    covered: {
      label: 'Covered',
      cls: 'border-good/30 text-emerald-300 bg-good/10',
      dot: 'bg-emerald-400 shadow-[0_0_8px_#10b981]',
    },
    partial: {
      label: 'Partial',
      cls: 'border-warn/30 text-amber-300 bg-warn/10',
      dot: 'bg-amber-400 shadow-[0_0_8px_#f59e0b]',
    },
    missing: {
      label: 'Missing',
      cls: 'border-bad/30 text-rose-400 bg-bad/10',
      dot: 'bg-rose-500 shadow-[0_0_8px_#f43f5e]',
    },
  }
  const m = map[state] ?? map.missing
  return (
    <span className={`${base} ${m.cls}`}>
      <Dot className={m.dot} />
      {m.label}
    </span>
  )
}

export function Pill({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-lg border border-line bg-surface2/60 px-2.5 py-1 text-[11px] font-medium text-slate-300 ${className}`}
    >
      {children}
    </span>
  )
}
