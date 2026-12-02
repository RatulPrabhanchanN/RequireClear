import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowUpDown,
  ChevronDown,
  Eye,
  Filter,
  Plus,
  Search,
  Sparkles,
  Trash2
} from 'lucide-react'

import { Card, PageHeader } from '../components/ui/Primitives'
import {
  deleteRequirement,
  getRequirements,
  type BackendRequirement
} from '../services/api'

import type { PageKey } from '../types/nav'

type Props = {
  onNavigate: (page: PageKey, id?: string) => void
}

type Status =
  | 'clear'
  | 'needs-review'
  | 'ambiguous'
  | 'high-risk'
  | string

function normalizeStatus(
  status?: string
): Status {
  const value =
    String(status || '')
      .toLowerCase()
      .trim()

  if (
    value.includes('high') ||
    value.includes('risk') ||
    value.includes('critical')
  ) {
    return 'high-risk'
  }

  if (
    value.includes('ambiguous') ||
    value.includes('unclear')
  ) {
    return 'ambiguous'
  }

  if (
    value.includes('review') ||
    value.includes('warning')
  ) {
    return 'needs-review'
  }

  return 'clear'
}

function statusLabel(status: string) {
  switch (normalizeStatus(status)) {
    case 'high-risk':
      return 'High Risk'

    case 'ambiguous':
      return 'Ambiguous'

    case 'needs-review':
      return 'Needs Review'

    default:
      return 'Clear'
  }
}

function statusStyle(status: string) {
  switch (normalizeStatus(status)) {
    case 'high-risk':
      return `
        border-bad/20
        bg-bad/[.07]
        text-bad
      `

    case 'ambiguous':
      return `
        border-warn/20
        bg-warn/[.07]
        text-warn
      `

    case 'needs-review':
      return `
        border-violet-400/20
        bg-violet-400/[.07]
        text-violet-200
      `

    default:
      return `
        border-good/20
        bg-good/[.07]
        text-good
      `
  }
}

function scoreStyle(score: number) {
  if (score >= 80) {
    return 'text-good'
  }

  if (score >= 60) {
    return 'text-sky-300'
  }

  if (score >= 40) {
    return 'text-warn'
  }

  return 'text-bad'
}

export function Requirements({
  onNavigate
}: Props) {

  const [rows, setRows] =
    useState<BackendRequirement[]>([])

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  const [search, setSearch] =
    useState('')

  const [statusFilter, setStatusFilter] =
    useState('all')

  const [moduleFilter, setModuleFilter] =
    useState('all')

  const [sortBy, setSortBy] =
    useState<
      'newest' |
      'oldest' |
      'score-high' |
      'score-low'
    >('newest')

  const [deletingId, setDeletingId] =
    useState<number | null>(null)

  const [hoveredId, setHoveredId] =
    useState<number | null>(null)

  async function load() {
    setLoading(true)
    setError('')

    try {
      const data =
        await getRequirements()

      setRows(
        Array.isArray(data)
          ? data
          : []
      )

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load requirements.'
      )

    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    load()
  }, [])

  const modules =
    useMemo(() => {

      const values =
        rows
          .map(row =>
            String(
              row.module || ''
            ).trim()
          )
          .filter(Boolean)

      return Array.from(
        new Set(values)
      ).sort()

    }, [rows])

  const filteredRows =
    useMemo(() => {

      const query =
        search
          .toLowerCase()
          .trim()

      let result =
        rows.filter(row => {

          const matchesSearch =
            !query ||
            [
              row.ref_id,
              row.title,
              row.text,
              row.module,
              row.type,
              row.priority
            ]
              .filter(Boolean)
              .some(value =>
                String(value)
                  .toLowerCase()
                  .includes(query)
              )

          const normalized =
            normalizeStatus(
              row.status
            )

          const matchesStatus =
            statusFilter === 'all' ||
            normalized === statusFilter

          const matchesModule =
            moduleFilter === 'all' ||
            String(
              row.module || ''
            ) === moduleFilter

          return (
            matchesSearch &&
            matchesStatus &&
            matchesModule
          )
        })

      result = [
        ...result
      ].sort((a, b) => {

        if (
          sortBy === 'score-high'
        ) {
          return (
            Number(
              b.quality_score || 0
            ) -
            Number(
              a.quality_score || 0
            )
          )
        }

        if (
          sortBy === 'score-low'
        ) {
          return (
            Number(
              a.quality_score || 0
            ) -
            Number(
              b.quality_score || 0
            )
          )
        }

        const aTime =
          new Date(
            (a as any).created_at || a.updated_at || 0
          ).getTime()

        const bTime =
          new Date(
            (b as any).created_at || b.updated_at || 0
          ).getTime()

        return sortBy === 'oldest'
          ? aTime - bTime
          : bTime - aTime
      })

      return result

    }, [
      rows,
      search,
      statusFilter,
      moduleFilter,
      sortBy
    ])

  const stats =
    useMemo(() => {

      const total =
        rows.length

      const clear =
        rows.filter(
          row =>
            normalizeStatus(
              row.status
            ) === 'clear'
        ).length

      const ambiguous =
        rows.filter(
          row =>
            normalizeStatus(
              row.status
            ) === 'ambiguous'
        ).length

      const highRisk =
        rows.filter(
          row =>
            normalizeStatus(
              row.status
            ) === 'high-risk'
        ).length

      return {
        total,
        clear,
        ambiguous,
        highRisk
      }

    }, [rows])

  async function handleDelete(
    row: BackendRequirement
  ) {

    const confirmed =
      window.confirm(
        `Delete ${row.ref_id} — ${row.title}?`
      )

    if (!confirmed) {
      return
    }

    setDeletingId(row.id)
    setError('')

    try {

      await deleteRequirement(
        row.id
      )

      setRows(current =>
        current.filter(
          item =>
            item.id !== row.id
        )
      )

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to delete requirement.'
      )

    } finally {
      setDeletingId(null)
    }
  }

  function openAnalysis(
    row: BackendRequirement
  ) {

    /*
     * Always use the backend numeric ID.
     * RequirementAnalysis normalizes it.
     */

    onNavigate(
      'analysis',
      String(row.id)
    )
  }

  return (
    <div className="animate-fade-up">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <PageHeader
        eyebrow="Requirements · workspace"
        title="Requirements"
        description="Review, search and analyze every software requirement in your workspace."
        action={
          <div className="flex items-center gap-2">

            <button
              onClick={() =>
                onNavigate(
                  'new-requirement'
                )
              }
              className="
                flex
                items-center
                gap-2
                rounded-xl
                border
                border-white/[.08]
                bg-white/[.025]
                px-3 py-2
                text-xs
                font-semibold
                text-muted
                transition
                hover:border-sky-400/20
                hover:bg-white/[.06]
                hover:text-white
              "
            >

              <Plus
                className="h-3.5 w-3.5"
              />

              Add requirement

            </button>

            <button
              onClick={() =>
                onNavigate(
                  'analyze'
                )
              }
              className="
                flex
                items-center
                gap-2
                rounded-xl
                bg-gradient-to-r
                from-sky-400
                to-violet-400
                px-3.5 py-2
                text-xs
                font-bold
                text-[#050811]
                shadow-[0_0_30px_rgba(99,102,241,.16)]
                transition
                hover:-translate-y-0.5
                hover:shadow-[0_0_35px_rgba(99,102,241,.28)]
              "
            >

              <Sparkles
                className="h-3.5 w-3.5"
              />

              Analyze new

            </button>

          </div>
        }
      />

      {/* =====================================================
          ERROR
      ====================================================== */}

      {error && (
        <div
          className="
            mb-4
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-bad/20
            bg-bad/[.06]
            px-4 py-3
            text-xs
            text-bad
          "
        >

          <AlertTriangle
            className="h-4 w-4"
          />

          <span className="flex-1">
            {error}
          </span>

          <button
            onClick={load}
            className="
              rounded-lg
              border
              border-bad/20
              px-2.5 py-1.5
              text-[10px]
              font-semibold
              hover:bg-bad/[.08]
            "
          >
            Retry
          </button>

        </div>
      )}

      {/* =====================================================
          KPI STRIP
      ====================================================== */}

      <div
        className="
          mb-4
          grid
          grid-cols-2
          gap-3
          lg:grid-cols-4
        "
      >

        <Kpi
          label="Total"
          value={stats.total}
          description="All requirements"
        />

        <Kpi
          label="Clear"
          value={stats.clear}
          description="Ready for engineering"
          tone="good"
        />

        <Kpi
          label="Ambiguous"
          value={stats.ambiguous}
          description="Need clarification"
          tone="warn"
        />

        <Kpi
          label="High risk"
          value={stats.highRisk}
          description="Require attention"
          tone="bad"
        />

      </div>

      {/* =====================================================
          MAIN CARD
      ====================================================== */}

      <Card
        glass
        className="overflow-hidden"
      >

        {/* FILTER BAR */}

        <div
          className="
            flex
            flex-col
            gap-3
            border-b
            border-white/[.06]
            p-4
            xl:flex-row
            xl:items-center
          "
        >

          {/* SEARCH */}

          <div
            className="
              relative
              min-w-0
              flex-1
            "
          >

            <Search
              className="
                pointer-events-none
                absolute
                left-3
                top-1/2
                h-3.5 w-3.5
                -translate-y-1/2
                text-faint
              "
            />

            <input
              value={search}
              onChange={event =>
                setSearch(
                  event.target.value
                )
              }
              placeholder="Search requirements, IDs, modules..."
              className="
                h-10
                w-full
                rounded-xl
                border
                border-white/[.07]
                bg-white/[.025]
                pl-9 pr-3
                text-xs
                text-white
                outline-none
                placeholder:text-faint
                transition
                focus:border-sky-400/30
                focus:bg-white/[.04]
              "
            />

          </div>

          {/* STATUS */}

          <FilterSelect
            icon={
              <Filter
                className="h-3.5 w-3.5"
              />
            }
            value={statusFilter}
            onChange={setStatusFilter}
            options={[
              {
                value: 'all',
                label: 'All status'
              },
              {
                value: 'clear',
                label: 'Clear'
              },
              {
                value: 'needs-review',
                label: 'Needs review'
              },
              {
                value: 'ambiguous',
                label: 'Ambiguous'
              },
              {
                value: 'high-risk',
                label: 'High risk'
              }
            ]}
          />

          {/* MODULE */}

          <FilterSelect
            value={moduleFilter}
            onChange={setModuleFilter}
            options={[
              {
                value: 'all',
                label: 'All modules'
              },
              ...modules.map(
                module => ({
                  value: module,
                  label: module
                })
              )
            ]}
          />

          {/* SORT */}

          <FilterSelect
            icon={
              <ArrowUpDown
                className="h-3.5 w-3.5"
              />
            }
            value={sortBy}
            onChange={value =>
              setSortBy(
                value as typeof sortBy
              )
            }
            options={[
              {
                value: 'newest',
                label: 'Newest'
              },
              {
                value: 'oldest',
                label: 'Oldest'
              },
              {
                value: 'score-high',
                label: 'Score: high'
              },
              {
                value: 'score-low',
                label: 'Score: low'
              }
            ]}
          />

        </div>

        {/* =================================================
            TABLE HEADER
        ================================================== */}

        <div
          className="
            hidden
            grid-cols-[100px_minmax(240px,1fr)_130px_110px_100px_70px]
            gap-4
            border-b
            border-white/[.05]
            px-5 py-3
            text-[9px]
            font-semibold
            uppercase
            tracking-[.14em]
            text-faint
            lg:grid
          "
        >

          <span>ID</span>
          <span>Requirement</span>
          <span>Module</span>
          <span>Status</span>
          <span>Quality</span>
          <span />

        </div>

        {/* =================================================
            LOADING
        ================================================== */}

        {loading && (
          <div
            className="
              space-y-2
              p-4
            "
          >

            {Array.from({
              length: 5
            }).map(
              (_, index) => (
                <div
                  key={index}
                  className="
                    h-20
                    animate-pulse
                    rounded-2xl
                    bg-white/[.025]
                  "
                />
              )
            )}

          </div>
        )}

        {/* =================================================
            EMPTY
        ================================================== */}

        {!loading &&
          filteredRows.length === 0 && (
            <div
              className="
                px-6
                py-16
                text-center
              "
            >

              <div
                className="
                  mx-auto
                  flex
                  h-12 w-12
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-white/[.07]
                  bg-white/[.025]
                "
              >

                <Search
                  className="
                    h-5 w-5
                    text-faint
                  "
                />

              </div>

              <h3
                className="
                  mt-4
                  text-sm
                  font-semibold
                "
              >
                No requirements found
              </h3>

              <p
                className="
                  mx-auto mt-2
                  max-w-sm
                  text-xs
                  leading-6
                  text-muted
                "
              >
                {rows.length === 0
                  ? 'Create your first requirement to start analyzing software requirements.'
                  : 'Try changing your search or filters.'}
              </p>

              {rows.length === 0 && (
                <button
                  onClick={() =>
                    onNavigate(
                      'new-requirement'
                    )
                  }
                  className="
                    mt-5
                    inline-flex
                    items-center
                    gap-2
                    rounded-xl
                    bg-gradient-to-r
                    from-sky-400
                    to-violet-400
                    px-4 py-2.5
                    text-xs
                    font-bold
                    text-[#050811]
                  "
                >

                  <Plus
                    className="h-3.5 w-3.5"
                  />

                  Add requirement

                </button>
              )}

            </div>
          )}

        {/* =================================================
            REQUIREMENT ROWS
        ================================================== */}

        {!loading &&
          filteredRows.length > 0 && (
            <div>

              {filteredRows.map(
                row => {

                  const score =
                    Number(
                      row.quality_score || 0
                    )

                  const isHovered =
                    hoveredId === row.id

                  const isDeleting =
                    deletingId === row.id

                  return (
                    <div
                      key={row.id}
                      onMouseEnter={() =>
                        setHoveredId(
                          row.id
                        )
                      }
                      onMouseLeave={() =>
                        setHoveredId(null)
                      }
                      onClick={() =>
                        openAnalysis(row)
                      }
                      className="
                        group
                        relative
                        cursor-pointer
                        border-b
                        border-white/[.045]
                        px-5 py-4
                        transition
                        duration-200
                        last:border-b-0
                        hover:bg-white/[.025]
                      "
                    >

                      {/* MOBILE / DESKTOP CONTENT */}

                      <div
                        className="
                          grid
                          grid-cols-1
                          gap-3
                          lg:grid-cols-[100px_minmax(240px,1fr)_130px_110px_100px_70px]
                          lg:items-center
                          lg:gap-4
                        "
                      >

                        {/* ID */}

                        <div>

                          <span
                            className="
                              font-mono
                              text-[10px]
                              font-semibold
                              text-sky-300
                            "
                          >
                            {row.ref_id ||
                              `REQ-${row.id}`}
                          </span>

                        </div>

                        {/* TITLE */}

                        <div
                          className="
                            min-w-0
                          "
                        >

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                            "
                          >

                            <h3
                              className="
                                truncate
                                text-xs
                                font-semibold
                                text-white
                                transition
                                group-hover:text-sky-100
                              "
                            >
                              {row.title ||
                                'Untitled requirement'}
                            </h3>

                            {isHovered && (
                              <Eye
                                className="
                                  hidden
                                  h-3.5 w-3.5
                                  shrink-0
                                  text-sky-300
                                  lg:block
                                "
                              />
                            )}

                          </div>

                          <p
                            className="
                              mt-1
                              line-clamp-1
                              text-[10px]
                              leading-5
                              text-faint
                            "
                          >
                            {row.text}
                          </p>

                          <div
                            className="
                              mt-2
                              flex
                              items-center
                              gap-2
                              lg:hidden
                            "
                          >

                            <span
                              className={`
                                rounded-full
                                border
                                px-2 py-0.5
                                text-[8px]
                                font-semibold
                                ${statusStyle(
                                  row.status
                                )}
                              `}
                            >
                              {statusLabel(
                                row.status
                              )}
                            </span>

                            <span
                              className="
                                text-[9px]
                                text-faint
                              "
                            >
                              {row.module ||
                                'General'}
                            </span>

                          </div>

                        </div>

                        {/* MODULE */}

                        <div
                          className="
                            hidden
                            truncate
                            text-[10px]
                            text-muted
                            lg:block
                          "
                        >
                          {row.module ||
                            'General'}
                        </div>

                        {/* STATUS */}

                        <div
                          className="
                            hidden
                            lg:block
                          "
                        >

                          <span
                            className={`
                              inline-flex
                              rounded-full
                              border
                              px-2 py-1
                              text-[8px]
                              font-semibold
                              uppercase
                              tracking-wide
                              ${statusStyle(
                                row.status
                              )}
                            `}
                          >
                            {statusLabel(
                              row.status
                            )}
                          </span>

                        </div>

                        {/* SCORE */}

                        <div
                          className="
                            hidden
                            lg:block
                          "
                        >

                          <div
                            className="
                              flex
                              items-center
                              gap-2
                            "
                          >

                            <span
                              className={`
                                font-mono
                                text-xs
                                font-bold
                                ${scoreStyle(
                                  score
                                )}
                              `}
                            >
                              {score || '—'}
                            </span>

                            {score > 0 && (
                              <div
                                className="
                                  h-1
                                  w-12
                                  overflow-hidden
                                  rounded-full
                                  bg-white/[.06]
                                "
                              >

                                <div
                                  className="
                                    h-full
                                    rounded-full
                                    bg-gradient-to-r
                                    from-sky-400
                                    to-violet-400
                                  "
                                  style={{
                                    width:
                                      `${Math.min(
                                        score,
                                        100
                                      )}%`
                                  }}
                                />

                              </div>
                            )}

                          </div>

                        </div>

                        {/* ACTIONS */}

                        <div
                          className="
                            flex
                            items-center
                            justify-end
                            gap-1
                          "
                        >

                          <button
                            onClick={event => {
                              event.stopPropagation()
                              openAnalysis(row)
                            }}
                            title="Open analysis"
                            className="
                              flex
                              h-8 w-8
                              items-center
                              justify-center
                              rounded-lg
                              border
                              border-white/[.07]
                              bg-white/[.025]
                              text-faint
                              opacity-100
                              transition
                              hover:border-sky-400/20
                              hover:bg-sky-400/[.08]
                              hover:text-sky-200
                              lg:opacity-0
                              lg:group-hover:opacity-100
                            "
                          >

                            <Eye
                              className="
                                h-3.5 w-3.5
                              "
                            />

                          </button>

                          <button
                            onClick={event => {
                              event.stopPropagation()
                              handleDelete(row)
                            }}
                            disabled={isDeleting}
                            title="Delete requirement"
                            className="
                              flex
                              h-8 w-8
                              items-center
                              justify-center
                              rounded-lg
                              border
                              border-white/[.07]
                              bg-white/[.025]
                              text-faint
                              opacity-100
                              transition
                              hover:border-bad/20
                              hover:bg-bad/[.08]
                              hover:text-bad
                              disabled:cursor-not-allowed
                              disabled:opacity-40
                              lg:opacity-0
                              lg:group-hover:opacity-100
                            "
                          >

                            {isDeleting ? (
                              <span
                                className="
                                  h-3
                                  w-3
                                  animate-spin
                                  rounded-full
                                  border
                                  border-faint
                                  border-t-transparent
                                "
                              />
                            ) : (
                              <Trash2
                                className="
                                  h-3.5 w-3.5
                                "
                              />
                            )}

                          </button>

                        </div>

                      </div>

                      {/* HOVER ACCENT */}

                      <div
                        className="
                          pointer-events-none
                          absolute
                          bottom-0
                          left-0
                          top-0
                          w-px
                          bg-gradient-to-b
                          from-transparent
                          via-sky-400/50
                          to-transparent
                          opacity-0
                          transition
                          group-hover:opacity-100
                        "
                      />

                    </div>
                  )
                }
              )}

            </div>
          )}

        {/* =================================================
            FOOTER
        ================================================== */}

        {!loading &&
          filteredRows.length > 0 && (
            <div
              className="
                flex
                items-center
                justify-between
                border-t
                border-white/[.05]
                px-5 py-3
                text-[9px]
                text-faint
              "
            >

              <span>
                Showing{' '}
                <strong className="text-muted">
                  {filteredRows.length}
                </strong>{' '}
                of{' '}
                <strong className="text-muted">
                  {rows.length}
                </strong>{' '}
                requirements
              </span>

              <button
                onClick={load}
                className="
                  rounded-lg
                  px-2.5 py-1.5
                  transition
                  hover:bg-white/[.05]
                  hover:text-white
                "
              >
                Refresh
              </button>

            </div>
          )}

      </Card>

    </div>
  )
}

/* =========================================================
   KPI
========================================================= */

function Kpi({
  label,
  value,
  description,
  tone = 'default'
}: {
  label: string
  value: number
  description: string
  tone?: 'default' | 'good' | 'warn' | 'bad'
}) {

  const valueClass =
    tone === 'good'
      ? 'text-good'
      : tone === 'warn'
        ? 'text-warn'
        : tone === 'bad'
          ? 'text-bad'
          : 'text-white'

  return (
    <div
      className="
        rounded-2xl
        border
        border-white/[.07]
        bg-white/[.025]
        p-4
        transition
        hover:border-white/[.12]
        hover:bg-white/[.04]
      "
    >

      <p
        className="
          text-[9px]
          font-semibold
          uppercase
          tracking-[.14em]
          text-faint
        "
      >
        {label}
      </p>

      <p
        className={`
          mt-2
          text-2xl
          font-semibold
          tracking-[-.04em]
          ${valueClass}
        `}
      >
        {value}
      </p>

      <p
        className="
          mt-1
          text-[9px]
          text-faint
        "
      >
        {description}
      </p>

    </div>
  )
}

/* =========================================================
   FILTER SELECT
========================================================= */

function FilterSelect({
  value,
  onChange,
  options,
  icon
}: {
  value: string
  onChange: (value: string) => void
  options: {
    value: string
    label: string
  }[]
  icon?: React.ReactNode
}) {

  return (
    <div
      className="
        relative
        shrink-0
      "
    >

      {icon && (
        <span
          className="
            pointer-events-none
            absolute
            left-3
            top-1/2
            z-10
            -translate-y-1/2
            text-faint
          "
        >
          {icon}
        </span>
      )}

      <select
        value={value}
        onChange={event =>
          onChange(
            event.target.value
          )
        }
        className={`
          h-10
          min-w-[135px]
          appearance-none
          rounded-xl
          border
          border-white/[.07]
          bg-white/[.025]
          py-2
          pr-8
          text-xs
          text-muted
          outline-none
          transition
          hover:bg-white/[.04]
          focus:border-sky-400/30
          ${icon ? 'pl-9' : 'pl-3'}
        `}
      >

        {options.map(
          option => (
            <option
              key={option.value}
              value={option.value}
              className="bg-[#080d18]"
            >
              {option.label}
            </option>
          )
        )}

      </select>

      <ChevronDown
        className="
          pointer-events-none
          absolute
          right-2.5
          top-1/2
          h-3.5 w-3.5
          -translate-y-1/2
          text-faint
        "
      />

    </div>
  )
}