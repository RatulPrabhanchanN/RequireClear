import { useEffect, useMemo, useState } from 'react'
import { ChevronDown, ArrowRight, BookOpen, Layers } from 'lucide-react'
import { userStories } from '../data/stories'
import { requirements } from '../data/requirements'
import type { StoryStatus } from '../types'
import { PageHeader, Card, SearchInput, EmptyState } from '../components/ui/Primitives'
import { StoryStatusBadge } from '../components/ui/Badge'
import type { PageKey } from '../types/nav'
import { getStories, getRequirements } from '../services/api'

const STATUS_FILTERS: { key: StoryStatus | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'draft', label: 'Draft' },
  { key: 'ready', label: 'Ready' },
  { key: 'in-progress', label: 'In progress' },
  { key: 'done', label: 'Done' },
]

export function UserStories({
  initialId,
  onNavigate,
}: {
  initialId: string | null
  onNavigate: (p: PageKey, id?: string) => void
}) {
  const [query, setQuery] = useState('')
  const [status, setStatus] = useState<StoryStatus | 'all'>('all')
  const [openId, setOpenId] = useState<string | null>(initialId)
  const [stories, setStories] = useState(userStories)
  const [reqs, setReqs] = useState(requirements)

  useEffect(() => {
    Promise.all([getStories(), getRequirements()])
      .then(([ss, rr]) => {
        if (ss.length) setStories(ss)
        if (rr.length)
          setReqs(
            rr.map(
              (r) =>
                ({
                  ...r,
                  id: requirements.find((x) => x.refId === r.ref_id)?.id ?? String(r.id),
                  refId: r.ref_id,
                  qualityScore: r.quality_score,
                  updatedAt: r.updated_at,
                  linkedStoryIds: [],
                } as any)
            )
          )
      })
      .catch(() => {})
  }, [])

  const filtered = useMemo(() => {
    return stories.filter((s) => {
      const matchesQuery =
        query.trim() === '' ||
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        s.refId.toLowerCase().includes(query.toLowerCase()) ||
        s.persona.toLowerCase().includes(query.toLowerCase())
      const matchesStatus = status === 'all' || s.status === status
      return matchesQuery && matchesStatus
    })
  }, [query, status, stories])

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow={`${stories.length} stories generated`}
        title="User Stories"
        description="Every story traces back to the requirement it was generated from with verified acceptance criteria."
      />

      {/* Filter and Search Bar */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <SearchInput
          value={query}
          onChange={setQuery}
          placeholder="Filter stories by persona, title, or reference…"
          className="w-full sm:w-80"
        />
        <div className="flex flex-wrap gap-1 rounded-xl border border-line bg-surface/80 p-1 shadow-sm">
          {STATUS_FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setStatus(f.key)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                status === f.key
                  ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-[#070c18] shadow-sm'
                  : 'text-muted hover:text-white'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {/* Stories Accordion List */}
      {filtered.length === 0 ? (
        <Card>
          <EmptyState
            title="No stories match your filters"
            description="Try clearing the status filter or search term."
          />
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((story) => {
            const req = reqs.find(
              (r) =>
                String(r.id) === String(story.requirementId) ||
                r.refId === (story as any).requirement_ref_id
            )
            const isOpen = openId === story.id
            return (
              <Card
                key={story.id}
                className={`transition-all duration-200 ${
                  isOpen ? 'border-cyan-500/40 shadow-card-hover' : ''
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : story.id)}
                  className="flex w-full items-center gap-4 px-5 py-4 text-left transition-colors hover:bg-cyan-500/[0.04]"
                >
                  <span className="font-mono text-xs font-bold text-cyan-400 bg-cyan-500/10 px-2 py-0.5 rounded border border-cyan-500/20">
                    {story.refId}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-white">{story.title}</p>
                    <p className="truncate text-xs text-muted font-medium mt-0.5">
                      As a <span className="text-cyan-300">{story.persona}</span>, I want to {story.action}…
                    </p>
                  </div>
                  <span className="hidden shrink-0 rounded-lg border border-line bg-surface2 px-2.5 py-1 font-mono text-[11px] font-semibold text-slate-300 sm:inline-block">
                    {story.points} pts
                  </span>
                  <StoryStatusBadge status={story.status} />
                  <ChevronDown
                    className={`h-4 w-4 shrink-0 text-faint transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-cyan-400' : ''
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="animate-fade-in border-t border-line px-5 py-5 bg-surface/40">
                    <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                          User Story Structure
                        </p>
                        <div className="rounded-xl border border-line bg-surface2/80 p-4 text-xs leading-relaxed text-ink shadow-sm">
                          <span className="text-faint font-semibold">As a </span>
                          <span className="font-bold text-cyan-300">{story.persona}</span>
                          <span className="text-faint font-semibold">, I want to </span>
                          <span className="font-bold text-white">{story.action}</span>
                          <span className="text-faint font-semibold">, so that </span>
                          <span className="font-medium text-slate-200">{story.benefit}</span>.
                        </div>
                        {req && (
                          <button
                            onClick={() => onNavigate('analysis', req.id)}
                            className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-bold text-cyan-400 hover:text-cyan-300 transition"
                          >
                            Trace to {req.refId} — {req.title} <ArrowRight className="h-3.5 w-3.5" />
                          </button>
                        )}
                      </div>
                      <div>
                        <p className="mb-2 text-xs font-bold uppercase tracking-wider text-cyan-400">
                          Gherkin Acceptance Criteria ({story.acceptanceCriteria.length})
                        </p>
                        <ul className="space-y-2.5">
                          {story.acceptanceCriteria.map((ac, i) => (
                            <li
                              key={ac.id}
                              className="rounded-xl border border-line bg-surface2/60 p-3.5 text-xs leading-relaxed text-slate-200"
                            >
                              <p className="mb-1.5 font-mono text-[10px] font-bold text-cyan-400">
                                Scenario {i + 1}
                              </p>
                              <div>
                                <span className="font-bold text-teal-400">Given </span>
                                {ac.given}
                              </div>
                              <div>
                                <span className="font-bold text-cyan-400">When </span>
                                {ac.when}
                              </div>
                              <div>
                                <span className="font-bold text-emerald-400">Then </span>
                                {ac.then}
                              </div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
