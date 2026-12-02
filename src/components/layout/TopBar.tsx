import { Search, Bell, Menu, Plus, Command, Sparkles } from 'lucide-react'
import type { PageKey } from '../../types/nav'

const TITLES: Record<PageKey, string> = {
  landing: '',
  analyze: 'Intake & Analyze',
  overview: 'Dashboard Overview',
  requirements: 'Requirements Repository',
  analysis: 'AI Specification Review',
  stories: 'User Stories & Criteria',
  traceability: 'Traceability Matrix',
  analytics: 'Quality Analytics',
  'new-requirement': 'New Requirement',
}

export function TopBar({
  page,
  onMenuClick,
  onSearchClick,
  onNewRequirement,
}: {
  page: PageKey
  onMenuClick: () => void
  onSearchClick: () => void
  onNewRequirement?: () => void
}) {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-line bg-[#070c18]/85 px-4 backdrop-blur-xl md:px-8">
      {/* Mobile Menu Trigger */}
      <button
        onClick={onMenuClick}
        className="rounded-xl p-2 text-muted hover:bg-white/[0.06] hover:text-ink md:hidden transition"
        aria-label="Open navigation menu"
      >
        <Menu className="h-5 w-5" />
      </button>

      {/* Breadcrumb */}
      <div className="flex items-center gap-2.5 text-xs">
        <span className="text-faint font-medium">RequireClear</span>
        <span className="text-faint/60">/</span>
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-surface2/60 border border-line px-2.5 py-1 text-xs font-semibold text-cyan-300">
          <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
          {TITLES[page]}
        </span>
      </div>

      {/* Right Actions */}
      <div className="ml-auto flex items-center gap-2.5">
        <button
          onClick={onSearchClick}
          className="group hidden items-center gap-2.5 rounded-xl border border-line bg-surface/70 px-3.5 py-2 text-xs text-muted transition hover:border-cyan-500/40 hover:bg-surface2 sm:flex shadow-sm"
        >
          <Search className="h-3.5 w-3.5 text-faint group-hover:text-cyan-400 transition-colors" />
          <span>Quick search</span>
          <div className="flex items-center gap-1 ml-1 text-faint font-mono text-[10px]">
            <span className="rounded border border-line bg-paper/60 px-1.5 py-0.5">/</span>
          </div>
        </button>

        <button
          className="rounded-xl p-2 text-faint hover:bg-white/[0.05] hover:text-muted transition relative"
          aria-label="Notifications"
        >
          <Bell className="h-4 w-4" />
          <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-cyan-400" />
        </button>

        <button
          onClick={onNewRequirement}
          className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-cyan-500 to-teal-500 px-4 py-2 text-xs font-bold text-[#070c18] transition-all duration-200 hover:from-cyan-400 hover:to-teal-400 hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] hover:scale-[1.02]"
        >
          <Plus className="h-3.5 w-3.5 stroke-[2.5]" />
          <span>New requirement</span>
        </button>
      </div>
    </header>
  )
}
