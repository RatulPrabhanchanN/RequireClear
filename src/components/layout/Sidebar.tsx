import {
  LayoutGrid,
  ListTree,
  ScanSearch,
  BookOpen,
  Waypoints,
  BarChart3,
  Layers,
  Plus,
  Sparkles,
  ShieldCheck
} from 'lucide-react'
import type { PageKey } from '../../types/nav'

const NAV: { key: PageKey; label: string; icon: typeof LayoutGrid }[] = [
  { key: 'overview', label: 'Dashboard', icon: LayoutGrid },
  { key: 'requirements', label: 'Requirements', icon: ListTree },
  { key: 'analysis', label: 'AI Analysis', icon: ScanSearch },
  { key: 'stories', label: 'User Stories', icon: BookOpen },
  { key: 'traceability', label: 'Traceability', icon: Waypoints },
  { key: 'analytics', label: 'Analytics', icon: BarChart3 },
]

export function Sidebar({
  active,
  onNavigate,
  flaggedCount,
  onAnalyze,
}: {
  active: PageKey
  onNavigate: (p: PageKey) => void
  flaggedCount: number
  onAnalyze?: () => void
}) {
  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col border-r border-line bg-[#090f1e]/90 md:flex backdrop-blur-2xl">
      {/* Brand Header */}
      <div className="flex h-16 items-center gap-3 border-b border-line px-5">
        <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 via-teal-400 to-sky-500 shadow-glow">
          <Layers className="h-5 w-5 text-[#070c18]" />
          <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-cyan-300 ring-2 ring-[#090f1e]" />
        </div>
        <div>
          <div className="text-[15px] font-bold tracking-tight text-white flex items-center gap-1.5">
            RequireClear
          </div>
          <div className="font-mono text-[9px] uppercase tracking-[0.18em] text-cyan-400 font-medium">
            Intelligence Engine
          </div>
        </div>
      </div>

      {/* Action CTA */}
      <div className="px-4 pt-4">
        <button
          onClick={onAnalyze}
          className="group flex w-full items-center gap-2.5 rounded-xl border border-cyan-500/30 bg-cyan-500/[0.08] px-3.5 py-2.5 text-left text-xs font-semibold text-cyan-300 transition-all duration-200 hover:border-cyan-400/50 hover:bg-cyan-500/[0.14] hover:shadow-[0_0_20px_rgba(6,182,212,0.18)]"
        >
          <div className="flex h-5 w-5 items-center justify-center rounded-lg bg-cyan-400/20 text-cyan-300 group-hover:scale-110 transition-transform">
            <Plus className="h-3.5 w-3.5" />
          </div>
          <span className="flex-1 font-medium">Analyze Document</span>
          <Sparkles className="h-3.5 w-3.5 text-teal-400 animate-pulse" />
        </button>
      </div>

      {/* Nav List */}
      <nav className="mt-4 flex-1 space-y-1 px-3">
        {NAV.map((item) => {
          const activeItem = active === item.key
          const Icon = item.icon
          return (
            <button
              key={item.key}
              onClick={() => onNavigate(item.key)}
              className={`group relative flex w-full items-center gap-3 rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition-all duration-150 ${
                activeItem
                  ? 'bg-cyan-500/[0.12] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] border border-cyan-500/25'
                  : 'text-muted hover:bg-white/[0.04] hover:text-ink'
              }`}
            >
              {activeItem && (
                <span className="absolute left-0 top-2 bottom-2 w-1 rounded-r-full bg-cyan-400 shadow-[0_0_8px_#06b6d4]" />
              )}
              <Icon
                className={`h-4 w-4 transition-colors ${
                  activeItem
                    ? 'text-cyan-400'
                    : 'text-faint group-hover:text-cyan-300'
                }`}
              />
              <span className="flex-1">{item.label}</span>
              {item.key === 'requirements' && flaggedCount > 0 && (
                <span className="rounded-full bg-bad/15 border border-bad/30 px-2 py-0.5 font-mono text-[10px] text-bad font-semibold">
                  {flaggedCount}
                </span>
              )}
            </button>
          )
        })}
      </nav>

      {/* Workspace Footer Profile */}
      <div className="border-t border-line p-3.5">
        <div className="flex items-center gap-3 rounded-xl bg-white/[0.02] border border-line/60 px-3 py-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-600 to-teal-700 text-[11px] font-bold text-white shadow-sm">
            RC
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-xs font-semibold text-ink flex items-center gap-1">
              Requirements Lead
              <ShieldCheck className="h-3 w-3 text-teal-400 inline" />
            </p>
            <p className="truncate text-[10px] text-faint font-mono">Platform v2.0 · Live</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
