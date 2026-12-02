import { useEffect, useMemo, useState } from 'react'
import { Search, X, FileText, Loader2, ArrowRight } from 'lucide-react'
import { requirements } from '../../data/requirements'
import { InlineScore } from '../ui/Score'
import { getRequirements } from '../../services/api'

export function SearchOverlay({ onClose, onSelect }: { onClose: () => void; onSelect: (reqId: string) => void }) {
  const [query, setQuery] = useState('')
  const [rows, setRows] = useState(requirements)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getRequirements()
      .then((data) =>
        setRows(
          data.map((r) => ({
            ...r,
            id: String(r.id),
            refId: r.ref_id,
            qualityScore: r.quality_score,
            updatedAt: r.updated_at,
            linkedStoryIds: [],
          } as any))
        )
      )
      .catch(() => {})
      .finally(() => setLoading(false))
  }, [])

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    return (
      q
        ? rows.filter(
            (r) =>
              r.title.toLowerCase().includes(q) ||
              r.refId.toLowerCase().includes(q) ||
              r.text.toLowerCase().includes(q)
          )
        : rows
    ).slice(0, 8)
  }, [query, rows])

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-[#070c18]/80 px-4 pt-20 backdrop-blur-md animate-fade-in"
      onClick={onClose}
    >
      <div
        className="w-full max-w-xl animate-rise-in overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#0d162b] shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(6,182,212,0.15)]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Bar */}
        <div className="flex items-center gap-3 border-b border-line px-5 py-3.5 bg-surface/80">
          <Search className="h-4 w-4 text-cyan-400 shrink-0" />
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search requirements by title, reference ID, or content…"
            className="flex-1 bg-transparent text-sm text-ink placeholder:text-faint focus:outline-none"
          />
          <kbd className="hidden rounded-md border border-line bg-paper/60 px-2 py-0.5 font-mono text-[10px] text-faint sm:block">
            ESC
          </kbd>
          <button
            onClick={onClose}
            className="rounded-lg p-1 text-faint hover:text-ink hover:bg-white/[0.06] transition"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Results List */}
        <ul className="max-h-[360px] overflow-y-auto py-2 divide-y divide-line/40">
          {loading && (
            <li className="flex items-center justify-center gap-2 px-4 py-10 text-xs text-muted">
              <Loader2 className="h-4 w-4 animate-spin text-cyan-400" />
              Loading requirements repository…
            </li>
          )}
          {!loading && results.length === 0 && (
            <li className="px-4 py-10 text-center text-xs text-muted">
              No matching requirements found.
            </li>
          )}
          {results.map((r) => (
            <li key={r.id}>
              <button
                onClick={() => onSelect(r.id)}
                className="group flex w-full items-center gap-3.5 px-5 py-3 text-left transition hover:bg-cyan-500/[0.08]"
              >
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface2 border border-line text-cyan-400 group-hover:border-cyan-500/40">
                  <FileText className="h-3.5 w-3.5" />
                </div>
                <span className="font-mono text-xs font-semibold text-cyan-300/80">
                  {r.refId}
                </span>
                <span className="min-w-0 flex-1 truncate text-xs font-medium text-ink group-hover:text-cyan-200">
                  {r.title}
                </span>
                <InlineScore score={r.qualityScore} />
                <ArrowRight className="h-3.5 w-3.5 text-faint opacity-0 group-hover:opacity-100 group-hover:text-cyan-400 transition" />
              </button>
            </li>
          ))}
        </ul>

        {/* Footer Shortcut Tip */}
        <div className="flex items-center justify-between border-t border-line bg-surface/90 px-5 py-2.5 text-2xs text-faint">
          <span>Tip: Press <kbd className="font-mono text-cyan-400 font-bold bg-surface2 px-1.5 py-0.5 rounded border border-line">/</kbd> anywhere to search</span>
          <span className="font-mono text-faint/80">RequireClear Workspace</span>
        </div>
      </div>
    </div>
  )
}
