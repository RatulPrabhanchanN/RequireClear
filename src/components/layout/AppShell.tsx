import { useState, type ReactNode } from 'react'
import { X, Layers, Compass, CheckCircle2 } from 'lucide-react'
import { Sidebar } from './Sidebar'
import { TopBar } from './TopBar'
import type { PageKey } from '../../types/nav'

export function AppShell({
  page,
  onNavigate,
  flaggedCount,
  onSearchClick,
  onNewRequirement,
  onAnalyze,
  children
}: {
  page: PageKey
  onNavigate: (p: PageKey) => void
  flaggedCount: number
  onSearchClick: () => void
  onNewRequirement?: () => void
  onAnalyze?: () => void
  children: ReactNode
}) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const navItems: { key: PageKey; label: string }[] = [
    { key: 'overview', label: 'Dashboard' },
    { key: 'requirements', label: 'Requirements' },
    { key: 'analysis', label: 'AI Analysis' },
    { key: 'stories', label: 'User Stories' },
    { key: 'traceability', label: 'Traceability' },
    { key: 'analytics', label: 'Analytics' },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden bg-[#070c18] text-ink font-sans">
      {/* Dynamic ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10 mesh-bg" />
      <div className="pointer-events-none fixed inset-0 -z-10 grid-bg opacity-30" />
      <div className="pointer-events-none fixed left-[15%] top-[-10%] -z-10 h-[28rem] w-[28rem] rounded-full bg-cyan-500/[0.08] blur-[100px]" />
      <div className="pointer-events-none fixed right-[8%] top-[15%] -z-10 h-[32rem] w-[32rem] rounded-full bg-teal-500/[0.07] blur-[120px]" />
      <div className="pointer-events-none fixed left-[35%] bottom-[5%] -z-10 h-80 w-80 rounded-full bg-sky-500/[0.05] blur-[90px]" />

      <Sidebar
        active={page}
        onNavigate={onNavigate}
        flaggedCount={flaggedCount}
        onAnalyze={onAnalyze}
      />

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden animate-fade-in">
          <div
            className="absolute inset-0 bg-[#070c18]/80 backdrop-blur-md"
            onClick={() => setMobileOpen(false)}
          />
          <div className="absolute inset-y-0 left-0 w-[280px] border-r border-line bg-surface/95 backdrop-blur-xl p-4 flex flex-col justify-between shadow-soft">
            <div>
              <div className="mb-6 flex items-center justify-between px-2 pt-2 pb-4 border-b border-line">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-teal-500 text-paper shadow-glow font-bold">
                    <Layers className="h-5 w-5 text-[#070c18]" />
                  </div>
                  <div>
                    <span className="text-base font-bold tracking-tight text-white block">RequireClear</span>
                    <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400">Intelligence</span>
                  </div>
                </div>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="rounded-lg p-1.5 text-faint hover:text-ink hover:bg-white/[0.05] transition"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <nav className="space-y-1">
                {navItems.map((item) => {
                  const isActive = page === item.key
                  return (
                    <button
                      key={item.key}
                      onClick={() => {
                        onNavigate(item.key)
                        setMobileOpen(false)
                      }}
                      className={`flex w-full items-center justify-between rounded-xl px-3.5 py-2.5 text-left text-sm font-medium transition ${
                        isActive
                          ? 'bg-cyan-500/[0.12] text-cyan-300 border border-cyan-500/30'
                          : 'text-muted hover:bg-white/[0.04] hover:text-ink'
                      }`}
                    >
                      <span>{item.label}</span>
                      {item.key === 'requirements' && flaggedCount > 0 && (
                        <span className="rounded-full bg-bad/[0.15] border border-bad/30 px-2 py-0.5 font-mono text-[10px] text-bad">
                          {flaggedCount}
                        </span>
                      )}
                    </button>
                  )
                })}
              </nav>
            </div>

            <div className="border-t border-line pt-4 px-2">
              <div className="flex items-center gap-2 text-xs text-faint">
                <CheckCircle2 className="h-3.5 w-3.5 text-teal-400" />
                <span>RequireClear v2.0 Workspace</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      <div className="md:pl-[256px]">
        <TopBar
          page={page}
          onMenuClick={() => setMobileOpen(true)}
          onSearchClick={onSearchClick}
          onNewRequirement={onNewRequirement}
        />
        <main className="min-h-[calc(100vh-64px)] px-4 py-6 md:px-8 md:py-8 max-w-7xl mx-auto">
          {children}
        </main>
      </div>
    </div>
  )
}
