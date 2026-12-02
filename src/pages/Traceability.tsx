import { useEffect, useState } from 'react'
import { ArrowRight, FileText, BookOpen, FlaskConical, Waypoints, CheckCircle2 } from 'lucide-react'
import { traceNodes, traceLinks } from '../data/traceability'
import type { TraceNode, TraceCoverageState } from '../types'
import { PageHeader, Card, CardHeader } from '../components/ui/Primitives'
import { CoverageBadge } from '../components/ui/Badge'
import { getTraceability } from '../services/api'

const kindIcon = { requirement: FileText, story: BookOpen, test: FlaskConical }
const FILTERS: { key: TraceCoverageState | 'all'; label: string }[] = [
  { key: 'all', label: 'All chains' },
  { key: 'covered', label: 'Covered' },
  { key: 'partial', label: 'Partial' },
  { key: 'missing', label: 'Missing' },
]

function NodeChip({ node }: { node: TraceNode }) {
  const Icon = kindIcon[node.kind]
  const tone =
    node.coverage === 'covered'
      ? 'border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-300'
      : node.coverage === 'partial'
      ? 'border-amber-500/30 bg-amber-500/[0.08] text-amber-300'
      : 'border-rose-500/30 bg-rose-500/[0.08] text-rose-300'

  return (
    <div className={`flex min-w-[200px] items-center gap-3 rounded-xl border px-3.5 py-2.5 ${tone} transition-all`}>
      <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface2/60 border border-line">
        <Icon className="h-3.5 w-3.5" />
      </div>
      <div className="min-w-0">
        <p className="font-mono text-[10px] font-bold opacity-80">{node.refId}</p>
        <p className="truncate text-xs font-semibold text-white">{node.title}</p>
      </div>
    </div>
  )
}

export function Traceability() {
  const [filter, setFilter] = useState<TraceCoverageState | 'all'>('all')
  const [chains, setChains] = useState<any[]>([])

  useEffect(() => {
    getTraceability()
      .then((rows) => {
        setChains(
          rows.map((row: any) => ({
            req: {
              id: `r-${row.requirement.id}`,
              refId: row.requirement.ref_id,
              kind: 'requirement',
              title: row.requirement.title,
              coverage: row.requirement.coverage,
            },
            stories: row.story
              ? [
                  {
                    id: `s-${row.story.id}`,
                    refId: row.story.ref_id,
                    kind: 'story',
                    title: row.story.title,
                    coverage: 'covered',
                  },
                ]
              : [],
            tests: row.story
              ? [
                  {
                    id: `t-${row.story.id}`,
                    refId: `${row.story.ref_id}-T1`,
                    kind: 'test',
                    title: 'Acceptance criteria',
                    coverage: 'covered',
                  },
                ]
              : [],
          }))
        )
      })
      .catch(() => {
        const reqs = traceNodes.filter((n) => n.kind === 'requirement')
        setChains(
          reqs.map((req) => {
            const storyIds = traceLinks
              .filter((l) => l.fromId === req.id)
              .map((l) => l.toId)
            return {
              req,
              stories: traceNodes.filter((n) => storyIds.includes(n.id)),
              tests: [],
            }
          })
        )
      })
  }, [])

  const filtered = chains.filter(
    (c) => filter === 'all' || c.req.coverage === filter
  )

  const counts = {
    covered: chains.filter((c) => c.req.coverage === 'covered').length,
    partial: chains.filter((c) => c.req.coverage === 'partial').length,
    missing: chains.filter((c) => c.req.coverage === 'missing').length,
  }

  return (
    <div className="animate-fade-in space-y-6">
      <PageHeader
        eyebrow="Verification Lineage"
        title="Traceability Matrix"
        description="Follow each requirement through to the generated user stories and tests that verify it."
      />

      {/* Coverage Status Summary */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-5 border-emerald-500/25">
          <p className="text-xs font-semibold text-emerald-400 uppercase tracking-wider">Fully covered</p>
          <p className="mt-2 text-3xl font-black text-emerald-400">{counts.covered}</p>
        </Card>
        <Card className="p-5 border-amber-500/25">
          <p className="text-xs font-semibold text-amber-400 uppercase tracking-wider">Partially covered</p>
          <p className="mt-2 text-3xl font-black text-amber-400">{counts.partial}</p>
        </Card>
        <Card className="p-5 border-rose-500/25">
          <p className="text-xs font-semibold text-rose-400 uppercase tracking-wider">No coverage</p>
          <p className="mt-2 text-3xl font-black text-rose-400">{counts.missing}</p>
        </Card>
      </div>

      {/* Filter Tabs */}
      <div className="flex w-fit items-center gap-1 rounded-xl border border-line bg-surface/80 p-1 shadow-sm">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition ${
              filter === f.key
                ? 'bg-gradient-to-r from-cyan-400 to-teal-400 text-[#070c18] shadow-sm'
                : 'text-muted hover:text-white'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Chains List */}
      <Card>
        <CardHeader
          title="Coverage chains"
          subtitle={`${filtered.length} requirement${filtered.length === 1 ? '' : 's'}`}
        />
        <ul className="divide-y divide-line/60">
          {filtered.map(({ req, stories, tests }) => (
            <li
              key={req.id}
              className="flex flex-wrap items-center gap-3 px-5 py-4 transition-colors hover:bg-cyan-500/[0.04]"
            >
              <NodeChip node={req} />
              {stories.length ? (
                stories.map((s: TraceNode) => (
                  <span key={s.id} className="flex items-center gap-3">
                    <ArrowRight className="h-4 w-4 text-cyan-400/60" />
                    <NodeChip node={s} />
                  </span>
                ))
              ) : (
                <span className="flex items-center gap-3">
                  <ArrowRight className="h-4 w-4 text-faint" />
                  <span className="rounded-xl border border-dashed border-line bg-surface2/40 px-3.5 py-2.5 text-xs font-medium text-faint">
                    No story generated
                  </span>
                </span>
              )}
              {tests.map((t: TraceNode) => (
                <span key={t.id} className="flex items-center gap-3">
                  <ArrowRight className="h-4 w-4 text-cyan-400/60" />
                  <NodeChip node={t} />
                </span>
              ))}
              <div className="ml-auto">
                <CoverageBadge state={req.coverage} />
              </div>
            </li>
          ))}
        </ul>
      </Card>
    </div>
  )
}
