import { useEffect, useState } from 'react'
import { ArrowRight, AlertTriangle, CheckCircle2, FileText, Waypoints, Sparkles, TrendingUp } from 'lucide-react'
import { requirements as demoRequirements } from '../data/requirements'
import { getRequirements, getSummary, getHealth, getStories } from '../services/api'
import { qualityTrend, moduleHealth } from '../data/analytics'
import { PageHeader, Card, CardHeader } from '../components/ui/Primitives'
import { InlineScore } from '../components/ui/Score'
import { StatusBadge, PriorityBadge } from '../components/ui/Badge'
import { Sparkline, HBarList } from '../components/ui/Charts'
import type { PageKey } from '../types/nav'

function KPI({
  label,
  value,
  sub,
  icon: Icon,
  tone = 'cyan',
}: {
  label: string
  value: string
  sub: string
  icon: typeof FileText
  tone?: 'cyan' | 'bad' | 'good'
}) {
  const toneCls =
    tone === 'bad'
      ? 'text-rose-400'
      : tone === 'good'
      ? 'text-emerald-400'
      : 'text-cyan-400'

  const iconBg =
    tone === 'bad'
      ? 'bg-rose-500/10 text-rose-400 border-rose-500/20'
      : tone === 'good'
      ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
      : 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20'

  return (
    <Card className="p-5 relative overflow-hidden transition-all duration-200 hover:border-cyan-500/40">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">{label}</span>
        <div className={`flex h-8 w-8 items-center justify-center rounded-xl border ${iconBg}`}>
          <Icon className="h-4 w-4" />
        </div>
      </div>
      <div className={`mt-3 font-sans text-3xl font-black tracking-tight leading-none ${toneCls}`}>
        {value}
      </div>
      <p className="mt-2 text-[11px] font-medium text-faint flex items-center gap-1.5">
        <span className="h-1 w-1 rounded-full bg-slate-500" />
        {sub}
      </p>
    </Card>
  )
}

export function Overview({ onNavigate }: { onNavigate: (p: PageKey, id?: string) => void }) {
  const [rows, setRows] = useState(demoRequirements)
  const [summary, setSummary] = useState<any>(null)
  const [health, setHealth] = useState<any>(null)

  useEffect(() => {
    Promise.all([getRequirements(), getSummary(), getHealth(), getStories()])
      .then(([rs, s, h, stories]) => {
        if (rs.length)
          setRows(
            rs.map(
              (r) =>
                ({
                  ...r,
                  id: String(r.id),
                  refId: r.ref_id,
                  qualityScore: r.quality_score,
                  updatedAt: r.updated_at,
                  linkedStoryIds: stories
                    .filter((st) => String(st.requirementId) === String(r.id))
                    .map((st) => st.id),
                } as any)
            )
          )
        setSummary(s)
        setHealth(h)
      })
      .catch(() => {})
  }, [])

  const flagged = rows.filter((r) => r.status === 'flagged')
  const avgScore =
    summary?.average_score ?? Math.round(rows.reduce((s, r) => s + r.qualityScore, 0) / rows.length)
  const covered = rows.filter((r) => r.linkedStoryIds.length > 0).length
  const coveragePct = Math.round((covered / rows.length) * 100)

  const recentFlagged = [...flagged].sort((a, b) => a.qualityScore - b.qualityScore).slice(0, 5)

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow="Commerce Platform · Workspace v2.0"
        action={
          health?.ai_mode ? (
            <span className="flex items-center gap-2 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.08] px-3.5 py-1.5 text-xs font-semibold text-cyan-300 shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-teal-400" />
              Engine: {health.ai_mode}
            </span>
          ) : undefined
        }
        title="Requirements are ready for review"
        description={`${flagged.length} requirements require engineering attention before sprint sign-off.`}
      />

      {/* KPI Grid */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <KPI
          label="Total requirements"
          value={String(summary?.requirements ?? rows.length)}
          sub="Synchronized repository"
          icon={FileText}
          tone="cyan"
        />
        <KPI
          label="Flagged for review"
          value={String(flagged.length)}
          sub="Below threshold (50 score)"
          icon={AlertTriangle}
          tone="bad"
        />
        <KPI
          label="Avg. quality score"
          value={String(avgScore)}
          sub="+4 vs. previous sprint"
          icon={CheckCircle2}
          tone="good"
        />
        <KPI
          label="Story coverage"
          value={`${coveragePct}%`}
          sub={`${covered} of ${rows.length} traced to stories`}
          icon={Waypoints}
          tone="cyan"
        />
      </div>

      {/* Main Split: Lowest Scoring & Quality Trends */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader
            title="Needs review"
            subtitle="Lowest-scoring requirements ordered by urgency"
            action={
              <button
                onClick={() => onNavigate('requirements')}
                className="flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
              >
                View all <ArrowRight className="h-3.5 w-3.5" />
              </button>
            }
          />
          <ul className="divide-y divide-line/60">
            {recentFlagged.map((r) => (
              <li key={r.id}>
                <button
                  onClick={() => onNavigate('analysis', r.id)}
                  className="group flex w-full items-center gap-4 px-5 py-3.5 text-left transition-colors hover:bg-cyan-500/[0.06]"
                >
                  <InlineScore score={r.qualityScore} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-xs font-bold text-cyan-300/80">{r.refId}</span>
                      <span className="truncate text-xs font-bold text-white group-hover:text-cyan-200">
                        {r.title}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-xs text-muted font-medium">{r.module}</p>
                  </div>
                  <PriorityBadge priority={r.priority} />
                  <StatusBadge status={r.status} />
                </button>
              </li>
            ))}
          </ul>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader
            title="Quality trend"
            subtitle="7-point rolling average, last 12 weeks"
          />
          <div className="px-5 py-4">
            <Sparkline data={qualityTrend.map((p) => p.avgScore)} />
            <div className="mt-2.5 flex justify-between font-mono text-[10px] text-faint">
              <span>{qualityTrend[0].label}</span>
              <span>{qualityTrend[qualityTrend.length - 1].label}</span>
            </div>
          </div>
          <div className="border-t border-line px-5 py-4 bg-surface/30">
            <p className="mb-3 text-xs font-bold text-slate-300 uppercase tracking-wider">
              Score by module
            </p>
            <HBarList data={moduleHealth.map((m) => ({ label: m.module, value: m.avgScore }))} />
          </div>
        </Card>
      </div>
    </div>
  )
}
