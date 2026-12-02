import { useEffect, useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleAlert,
  FileText,
  Loader2,
  RefreshCw,
  Sparkles,
  Target,
  TestTube2,
  Wand2
} from 'lucide-react'

import {
  Card,
  CardHeader,
  PageHeader
} from '../components/ui/Primitives'

import {
  analyzeRequirement,
  getAnalysis,
  getRequirement,
  getRequirements,
  type AnalysisResult,
  type BackendRequirement
} from '../services/api'

import type { PageKey } from '../types/nav'

type Props = {
  onNavigate: (
    page: PageKey,
    id?: string
  ) => void
  id?: string
  requirementId?: string | null
}

function scoreLabel(score: number) {
  if (score >= 80) return 'Excellent'
  if (score >= 65) return 'Good'
  if (score >= 50) return 'Needs review'
  return 'Critical'
}

function scoreClass(score: number) {
  if (score >= 80) {
    return 'text-good'
  }

  if (score >= 65) {
    return 'text-sky-300'
  }

  if (score >= 50) {
    return 'text-warn'
  }

  return 'text-bad'
}

function severityClass(
  severity: string
) {
  const value =
    severity.toLowerCase()

  if (
    value.includes('critical') ||
    value.includes('high')
  ) {
    return 'border-bad/20 bg-bad/[.06] text-bad'
  }

  if (
    value.includes('warning') ||
    value.includes('medium')
  ) {
    return 'border-warn/20 bg-warn/[.06] text-warn'
  }

  return 'border-sky-400/15 bg-sky-400/[.05] text-sky-200'
}

export function RequirementAnalysis({
  onNavigate,
  id: propId,
  requirementId
}: Props) {
  const id = propId || (requirementId ?? undefined)

  const [requirements, setRequirements] =
    useState<BackendRequirement[]>([])

  const [requirement, setRequirement] =
    useState<BackendRequirement | null>(null)

  const [analysis, setAnalysis] =
    useState<AnalysisResult | null>(null)

  const [loading, setLoading] =
    useState(true)

  const [analyzing, setAnalyzing] =
    useState(false)

  const [error, setError] =
    useState('')

  const [expandedIssue, setExpandedIssue] =
    useState<string | null>(null)

  /*
   * Load the requirement list first.
   * This prevents the old "Requirement not found"
   * problem caused by mixing frontend IDs and REQ IDs.
   */

  useEffect(() => {
    let cancelled = false

    async function load() {
      setLoading(true)
      setError('')

      try {
        const rows =
          await getRequirements()

        if (cancelled) return

        setRequirements(rows)

        let selected:
          BackendRequirement | undefined

        if (id) {
          selected =
            rows.find(
              row =>
                String(row.id) ===
                String(id)
            )

          if (!selected) {
            selected =
              rows.find(
                row =>
                  row.ref_id === id
              )
          }
        }

        if (!selected && rows.length) {
          selected = rows[0]
        }

        if (!selected) {
          throw new Error(
            'No requirements are available yet.'
          )
        }

        setRequirement(selected)

        /*
         * Try existing analysis.
         */

        try {
          const existing =
            await getAnalysis(
              selected.id
            )

          if (!cancelled) {
            setAnalysis(existing)
          }
        } catch {
          /*
           * No existing analysis is okay.
           * We will show the Analyze button.
           */
          if (!cancelled) {
            setAnalysis(null)
          }
        }

      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : 'Unable to load requirement.'
          )
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    load()

    return () => {
      cancelled = true
    }
  }, [id])

  /*
   * Change selected requirement without
   * navigating to a broken/stale local ID.
   */

  async function selectRequirement(
    nextId: number
  ) {

    const selected =
      requirements.find(
        row =>
          row.id === nextId
      )

    if (!selected) return

    setRequirement(selected)
    setAnalysis(null)
    setError('')
    setLoading(true)

    try {
      const existing =
        await getAnalysis(
          selected.id
        )

      setAnalysis(existing)
    } catch {
      setAnalysis(null)
    } finally {
      setLoading(false)
    }
  }

  /*
   * REAL ANALYSIS ACTION
   */

  async function runAnalysis() {

    if (!requirement || analyzing) {
      return
    }

    setAnalyzing(true)
    setError('')

    try {

      const result =
        await analyzeRequirement({
          requirement_id:
            requirement.id,

          refId:
            requirement.ref_id,

          title:
            requirement.title,

          text:
            requirement.text
        })

      setAnalysis(result)

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Analysis failed. Please try again.'
      )

    } finally {
      setAnalyzing(false)
    }
  }

  const score =
    analysis?.quality_score ?? 0

  const issues =
    analysis?.issues ?? []

  const criticalCount =
    issues.filter(
      issue =>
        issue.severity
          .toLowerCase()
          .includes('critical') ||
        issue.severity
          .toLowerCase()
          .includes('high')
    ).length

  const warningCount =
    issues.filter(
      issue =>
        issue.severity
          .toLowerCase()
          .includes('warning') ||
        issue.severity
          .toLowerCase()
          .includes('medium')
    ).length

  const averageSubScore =
    useMemo(() => {

      if (
        !analysis?.sub_scores?.length
      ) {
        return 0
      }

      return Math.round(
        analysis.sub_scores.reduce(
          (sum, item) =>
            sum + Number(
              item.value || 0
            ),
          0
        ) /
        analysis.sub_scores.length
      )

    }, [analysis])

  if (loading) {
    return (
      <div className="animate-fade-up">

        <PageHeader
          eyebrow="Requirements · analysis"
          title="Requirement Analysis"
          description="Loading the requirement intelligence workspace..."
        />

        <div
          className="
            flex min-h-[420px]
            items-center
            justify-center
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
              rounded-2xl
              border
              border-white/[.07]
              bg-white/[.025]
              px-6 py-4
              text-sm
              text-muted
            "
          >

            <Loader2
              className="
                h-5 w-5
                animate-spin
                text-sky-300
              "
            />

            Loading requirement intelligence...

          </div>

        </div>

      </div>
    )
  }

  if (!requirement) {
    return (
      <div className="animate-fade-up">

        <PageHeader
          eyebrow="Requirements · analysis"
          title="Requirement Analysis"
          description="No requirement could be selected."
        />

        <Card
          glass
          className="p-10 text-center"
        >

          <FileText
            className="
              mx-auto
              h-10 w-10
              text-faint
            "
          />

          <h3
            className="
              mt-4
              text-base
              font-semibold
            "
          >
            No requirement found
          </h3>

          <p
            className="
              mx-auto mt-2
              max-w-md
              text-xs
              leading-6
              text-muted
            "
          >
            Create a requirement first,
            then return here to analyze it.
          </p>

          <button
            onClick={() =>
              onNavigate(
                'new-requirement'
              )
            }
            className="
              mt-5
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
            Add requirement
          </button>

        </Card>

      </div>
    )
  }

  return (
    <div className="animate-fade-up">

      {/* =================================================
          HEADER
      ================================================= */}

      <PageHeader
        eyebrow={`Requirements · ${requirement.ref_id}`}
        title="Requirement Analysis"
        description="Turn this requirement into a clearer, testable and engineering-ready specification."
        action={
          <button
            onClick={() =>
              onNavigate(
                'requirements'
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
              text-muted
              transition
              hover:bg-white/[.06]
              hover:text-white
            "
          >

            <ArrowLeft
              className="h-3.5 w-3.5"
            />

            Requirements

          </button>
        }
      />

      {/* =================================================
          REQUIREMENT SELECTOR
      ================================================= */}

      <div
        className="
          mb-4
          rounded-2xl
          border
          border-white/[.07]
          bg-[#080d18]/80
          p-3
          shadow-[0_20px_80px_rgba(0,0,0,.2)]
        "
      >

        <div
          className="
            flex
            flex-col
            gap-3
            md:flex-row
            md:items-center
            md:justify-between
          "
        >

          <div
            className="
              flex
              items-center
              gap-3
            "
          >

            <div
              className="
                flex
                h-9 w-9
                items-center
                justify-center
                rounded-xl
                bg-gradient-to-br
                from-sky-400/20
                to-violet-400/20
                text-sky-200
              "
            >
              <FileText
                className="h-4 w-4"
              />
            </div>

            <div>

              <p
                className="
                  font-mono
                  text-[10px]
                  text-sky-300
                "
              >
                {requirement.ref_id}
              </p>

              <p
                className="
                  mt-0.5
                  text-sm
                  font-semibold
                "
              >
                {requirement.title}
              </p>

            </div>

          </div>

          <div
            className="
              flex
              items-center
              gap-2
            "
          >

            <select
              value={requirement.id}
              onChange={event =>
                selectRequirement(
                  Number(
                    event.target.value
                  )
                )
              }
              className="
                max-w-[280px]
                rounded-xl
                border
                border-white/[.08]
                bg-[#080d18]
                px-3 py-2
                text-xs
                text-white
                outline-none
                focus:border-sky-400/40
              "
            >

              {requirements.map(
                row => (
                  <option
                    key={row.id}
                    value={row.id}
                  >
                    {row.ref_id} · {row.title}
                  </option>
                )
              )}

            </select>

            <button
              onClick={runAnalysis}
              disabled={analyzing}
              className="
                flex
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
                shadow-[0_0_30px_rgba(99,102,241,.18)]
                transition
                hover:-translate-y-0.5
                hover:shadow-[0_0_40px_rgba(99,102,241,.3)]
                disabled:cursor-not-allowed
                disabled:opacity-50
              "
            >

              {analyzing ? (
                <Loader2
                  className="
                    h-3.5 w-3.5
                    animate-spin
                  "
                />
              ) : (
                <Sparkles
                  className="h-3.5 w-3.5"
                />
              )}

              {analyzing
                ? 'Analyzing...'
                : 'Run AI Analysis'}

            </button>

          </div>

        </div>

      </div>

      {/* =================================================
          ERROR
      ================================================= */}

      {error && (
        <div
          className="
            mb-4
            flex
            items-start
            gap-3
            rounded-2xl
            border
            border-bad/20
            bg-bad/[.06]
            p-4
            text-xs
            text-bad
          "
        >

          <CircleAlert
            className="
              mt-0.5
              h-4 w-4
              shrink-0
            "
          />

          <div className="flex-1">

            <p className="font-semibold">
              Analysis issue
            </p>

            <p className="mt-1 opacity-80">
              {error}
            </p>

          </div>

          <button
            onClick={runAnalysis}
            disabled={analyzing}
            className="
              flex
              items-center
              gap-1.5
              rounded-lg
              border
              border-bad/20
              px-2.5 py-1.5
              text-[10px]
              transition
              hover:bg-bad/[.08]
            "
          >

            <RefreshCw
              className="h-3 w-3"
            />

            Retry

          </button>

        </div>
      )}

      {/* =================================================
          ORIGINAL REQUIREMENT
      ================================================= */}

      <Card
        glass
        className="
          mb-4
          overflow-hidden
        "
      >

        <CardHeader
          title="Original requirement"
          subtitle="The source text RequireClear is evaluating."
          action={
            <span
              className="
                rounded-full
                border
                border-white/[.08]
                bg-white/[.025]
                px-2.5 py-1
                font-mono
                text-[9px]
                uppercase
                tracking-wider
                text-faint
              "
            >
              {requirement.module}
            </span>
          }
        />

        <div
          className="
            p-5
          "
        >

          <div
            className="
              rounded-2xl
              border
              border-white/[.06]
              bg-black/20
              p-5
            "
          >

            <p
              className="
                text-[13px]
                leading-7
                text-ink2
              "
            >
              {requirement.text}
            </p>

          </div>

        </div>

      </Card>

      {/* =================================================
          SCORE + METRICS
      ================================================= */}

      <div
        className="
          grid
          grid-cols-1
          gap-4
          lg:grid-cols-5
        "
      >

        {/* SCORE */}

        <Card
          glass
          className="
            relative
            overflow-hidden
            lg:col-span-2
          "
        >

          <div
            className="
              pointer-events-none
              absolute
              -right-20
              -top-20
              h-52
              w-52
              rounded-full
              bg-violet-500/[.12]
              blur-3xl
            "
          />

          <div className="p-5">

            <div
              className="
                flex
                items-start
                justify-between
              "
            >

              <div>

                <p
                  className="
                    text-[10px]
                    font-semibold
                    uppercase
                    tracking-[.16em]
                    text-faint
                  "
                >
                  Requirement quality
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-muted
                  "
                >
                  Overall RequireClear score
                </p>

              </div>

              <Target
                className="
                  h-4 w-4
                  text-violet-300
                "
              />

            </div>

            <div
              className="
                mt-8
                flex
                items-end
                gap-3
              "
            >

              <span
                className={`
                  text-6xl
                  font-semibold
                  tracking-[-.06em]
                  ${scoreClass(score)}
                `}
              >
                {analysis
                  ? score
                  : '—'}
              </span>

              {analysis && (
                <span
                  className="
                    mb-2
                    text-sm
                    text-faint
                  "
                >
                  / 100
                </span>
              )}

            </div>

            {analysis ? (
              <>

                <div
                  className="
                    mt-4
                    h-2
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
                      via-indigo-400
                      to-violet-400
                      transition-all
                      duration-1000
                    "
                    style={{
                      width:
                        `${score}%`
                    }}
                  />

                </div>

                <div
                  className="
                    mt-3
                    flex
                    items-center
                    justify-between
                  "
                >

                  <span
                    className={`
                      text-xs
                      font-semibold
                      ${scoreClass(score)}
                    `}
                  >
                    {scoreLabel(score)}
                  </span>

                  <span
                    className="
                      text-[10px]
                      text-faint
                    "
                  >
                    {analysis.ai_mode ===
                    'local-fallback'
                      ? 'RequireClear fallback engine'
                      : analysis.model ||
                        'AI analysis'}
                  </span>

                </div>

              </>
            ) : (
              <button
                onClick={runAnalysis}
                disabled={analyzing}
                className="
                  mt-5
                  flex
                  w-full
                  items-center
                  justify-center
                  gap-2
                  rounded-xl
                  border
                  border-sky-400/20
                  bg-sky-400/[.06]
                  px-4 py-3
                  text-xs
                  font-semibold
                  text-sky-200
                  transition
                  hover:bg-sky-400/[.1]
                "
              >

                <Wand2
                  className="h-3.5 w-3.5"
                />

                Analyze this requirement

              </button>
            )}

          </div>

        </Card>

        {/* SUB SCORES */}

        <Card
          glass
          className="
            lg:col-span-3
          "
        >

          <CardHeader
            title="Quality dimensions"
            subtitle={
              analysis
                ? `${averageSubScore}/100 average across ${analysis.sub_scores.length} dimensions`
                : 'Run analysis to calculate dimensions'
            }
          />

          <div className="p-5">

            {analysis?.sub_scores?.length ? (

              <div
                className="
                  grid
                  grid-cols-1
                  gap-3
                  sm:grid-cols-2
                "
              >

                {analysis.sub_scores.map(
                  item => {

                    const value =
                      Number(
                        item.value || 0
                      )

                    return (
                      <div
                        key={item.label}
                        className="
                          group
                          rounded-2xl
                          border
                          border-white/[.06]
                          bg-white/[.025]
                          p-4
                          transition
                          hover:border-violet-400/20
                          hover:bg-violet-400/[.035]
                        "
                      >

                        <div
                          className="
                            flex
                            items-center
                            justify-between
                          "
                        >

                          <span
                            className="
                              text-xs
                              font-semibold
                            "
                          >
                            {item.label}
                          </span>

                          <span
                            className={`
                              font-mono
                              text-sm
                              font-bold
                              ${scoreClass(value)}
                            `}
                          >
                            {value}
                          </span>

                        </div>

                        <div
                          className="
                            mt-3
                            h-1.5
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
                              transition-all
                              duration-700
                            "
                            style={{
                              width:
                                `${value}%`
                            }}
                          />

                        </div>

                        <p
                          className="
                            mt-2
                            text-[10px]
                            leading-5
                            text-faint
                          "
                        >
                          {item.description}
                        </p>

                      </div>
                    )
                  }
                )}

              </div>

            ) : (

              <div
                className="
                  flex
                  min-h-[180px]
                  items-center
                  justify-center
                  rounded-2xl
                  border
                  border-dashed
                  border-white/[.08]
                  bg-white/[.015]
                  text-center
                "
              >

                <div>

                  <Sparkles
                    className="
                      mx-auto
                      h-6 w-6
                      text-violet-300/60
                    "
                  />

                  <p
                    className="
                      mt-3
                      text-xs
                      font-medium
                    "
                  >
                    Ready for analysis
                  </p>

                  <p
                    className="
                      mt-1
                      text-[10px]
                      text-faint
                    "
                  >
                    RequireClear will score clarity,
                    completeness, testability and consistency.
                  </p>

                </div>

              </div>

            )}

          </div>

        </Card>

      </div>

      {/* =================================================
          ISSUES
      ================================================= */}

      <Card
        glass
        className="
          mt-4
          overflow-hidden
        "
      >

        <CardHeader
          title="Detected issues"
          subtitle={
            analysis
              ? `${issues.length} issue${issues.length === 1 ? '' : 's'} identified`
              : 'Run analysis to detect requirement risks'
          }
          action={
            analysis && (
              <div
                className="
                  flex
                  items-center
                  gap-2
                  text-[9px]
                "
              >

                {criticalCount > 0 && (
                  <span
                    className="
                      rounded-full
                      border
                      border-bad/20
                      bg-bad/[.06]
                      px-2 py-1
                      text-bad
                    "
                  >
                    {criticalCount} critical
                  </span>
                )}

                {warningCount > 0 && (
                  <span
                    className="
                      rounded-full
                      border
                      border-warn/20
                      bg-warn/[.06]
                      px-2 py-1
                      text-warn
                    "
                  >
                    {warningCount} warning
                  </span>
                )}

              </div>
            )
          }
        />

        <div className="p-5">

          {!analysis ? (

            <div
              className="
                rounded-2xl
                border
                border-dashed
                border-white/[.08]
                p-8
                text-center
              "
            >

              <AlertTriangle
                className="
                  mx-auto
                  h-7 w-7
                  text-faint
                "
              />

              <p
                className="
                  mt-3
                  text-xs
                  text-muted
                "
              >
                No analysis yet.
              </p>

              <button
                onClick={runAnalysis}
                className="
                  mt-4
                  rounded-xl
                  bg-white/[.06]
                  px-4 py-2
                  text-xs
                  font-semibold
                  transition
                  hover:bg-white/[.1]
                "
              >
                Run analysis
              </button>

            </div>

          ) : issues.length === 0 ? (

            <div
              className="
                flex
                items-center
                gap-4
                rounded-2xl
                border
                border-good/20
                bg-good/[.05]
                p-5
              "
            >

              <div
                className="
                  flex
                  h-10 w-10
                  shrink-0
                  items-center
                  justify-center
                  rounded-xl
                  bg-good/[.1]
                "
              >

                <CheckCircle2
                  className="
                    h-5 w-5
                    text-good
                  "
                />

              </div>

              <div>

                <p
                  className="
                    text-sm
                    font-semibold
                    text-good
                  "
                >
                  No major issues detected
                </p>

                <p
                  className="
                    mt-1
                    text-xs
                    text-muted
                  "
                >
                  This requirement passed the
                  current RequireClear quality checks.
                </p>

              </div>

            </div>

          ) : (

            <div className="space-y-3">

              {issues.map(
                issue => {

                  const expanded =
                    expandedIssue ===
                    issue.id

                  return (
                    <div
                      key={issue.id}
                      className="
                        overflow-hidden
                        rounded-2xl
                        border
                        border-white/[.06]
                        bg-white/[.02]
                      "
                    >

                      <button
                        onClick={() =>
                          setExpandedIssue(
                            expanded
                              ? null
                              : issue.id
                          )
                        }
                        className="
                          flex
                          w-full
                          items-center
                          gap-3
                          p-4
                          text-left
                          transition
                          hover:bg-white/[.035]
                        "
                      >

                        {expanded ? (
                          <ChevronDown
                            className="
                              h-4 w-4
                              text-faint
                            "
                          />
                        ) : (
                          <ChevronRight
                            className="
                              h-4 w-4
                              text-faint
                            "
                          />
                        )}

                        <span
                          className="
                            font-mono
                            text-[9px]
                            text-faint
                          "
                        >
                          {issue.id}
                        </span>

                        <span
                          className="
                            flex-1
                            text-xs
                            font-semibold
                          "
                        >
                          {issue.category}
                        </span>

                        <span
                          className={`
                            rounded-full
                            border
                            px-2
                            py-1
                            text-[9px]
                            font-semibold
                            uppercase
                            ${severityClass(
                              issue.severity
                            )}
                          `}
                        >
                          {issue.severity}
                        </span>

                      </button>

                      {expanded && (
                        <div
                          className="
                            border-t
                            border-white/[.06]
                            px-11
                            pb-5
                            pt-4
                          "
                        >

                          <p
                            className="
                              text-xs
                              leading-6
                              text-muted
                            "
                          >
                            {issue.description}
                          </p>

                          {issue.span && (
                            <div
                              className="
                                mt-3
                                rounded-xl
                                border
                                border-violet-400/15
                                bg-violet-400/[.04]
                                px-3 py-2
                                font-mono
                                text-[10px]
                                text-violet-200
                              "
                            >
                              Detected text:
                              <span className="ml-2">
                                “{issue.span}”
                              </span>
                            </div>
                          )}

                        </div>
                      )}

                    </div>
                  )
                }
              )}

            </div>

          )}

        </div>

      </Card>

      {/* =================================================
          IMPROVED REQUIREMENT
      ================================================= */}

      {analysis && (
        <div
          className="
            mt-4
            grid
            grid-cols-1
            gap-4
            lg:grid-cols-2
          "
        >

          <Card
            glass
            className="overflow-hidden"
          >

            <CardHeader
              title="Engineering-ready recommendation"
              subtitle="A clearer version that preserves the original intent."
              action={
                <Wand2
                  className="
                    h-4 w-4
                    text-violet-300
                  "
                />
              }
            />

            <div className="p-5">

              <div
                className="
                  rounded-2xl
                  border
                  border-violet-400/15
                  bg-gradient-to-br
                  from-violet-400/[.06]
                  to-sky-400/[.035]
                  p-5
                "
              >

                <p
                  className="
                    text-[13px]
                    leading-7
                    text-ink2
                  "
                >
                  {analysis.improved_text}
                </p>

              </div>

              {analysis.rationale?.length > 0 && (
                <div className="mt-4 space-y-2">

                  {analysis.rationale.map(
                    (reason, index) => (
                      <div
                        key={index}
                        className="
                          flex
                          gap-2
                          text-[10px]
                          leading-5
                          text-muted
                        "
                      >

                        <CheckCircle2
                          className="
                            mt-0.5
                            h-3.5 w-3.5
                            shrink-0
                            text-sky-300
                          "
                        />

                        {reason}

                      </div>
                    )
                  )}

                </div>
              )}

            </div>

          </Card>

          {/* USER STORY */}

          <Card
            glass
            className="overflow-hidden"
          >

            <CardHeader
              title="Generated user story"
              subtitle="A development-ready expression of the requirement."
              action={
                <FileText
                  className="
                    h-4 w-4
                    text-sky-300
                  "
                />
              }
            />

            <div className="p-5">

              {analysis.story ? (
                <>

                  <div
                    className="
                      rounded-2xl
                      border
                      border-white/[.06]
                      bg-white/[.025]
                      p-4
                    "
                  >

                    <p
                      className="
                        text-sm
                        leading-6
                      "
                    >
                      As a{' '}
                      <span
                        className="
                          font-semibold
                          text-sky-200
                        "
                      >
                        {analysis.story.persona}
                      </span>
                      , I want to{' '}
                      <span
                        className="
                          font-semibold
                          text-violet-200
                        "
                      >
                        {analysis.story.action}
                      </span>
                      , so that{' '}
                      <span
                        className="
                          font-semibold
                          text-sky-200
                        "
                      >
                        {analysis.story.benefit}
                      </span>
                      .
                    </p>

                  </div>

                  {analysis.story
                    .acceptanceCriteria
                    ?.length > 0 && (
                    <div className="mt-4">

                      <div
                        className="
                          mb-3
                          flex
                          items-center
                          gap-2
                        "
                      >

                        <TestTube2
                          className="
                            h-3.5 w-3.5
                            text-violet-300
                          "
                        />

                        <span
                          className="
                            text-[10px]
                            font-semibold
                            uppercase
                            tracking-[.14em]
                            text-faint
                          "
                        >
                          Acceptance criteria
                        </span>

                      </div>

                      <div className="space-y-2">

                        {analysis.story
                          .acceptanceCriteria
                          .map(
                            criterion => (
                              <div
                                key={
                                  criterion.id
                                }
                                className="
                                  rounded-xl
                                  border
                                  border-white/[.06]
                                  bg-black/10
                                  p-3
                                "
                              >

                                <span
                                  className="
                                    font-mono
                                    text-[9px]
                                    text-violet-300
                                  "
                                >
                                  {criterion.id}
                                </span>

                                <p
                                  className="
                                    mt-2
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  "
                                >
                                  <strong>
                                    Given:
                                  </strong>{' '}
                                  {criterion.given}
                                </p>

                                <p
                                  className="
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  "
                                >
                                  <strong>
                                    When:
                                  </strong>{' '}
                                  {criterion.when}
                                </p>

                                <p
                                  className="
                                    text-[10px]
                                    leading-5
                                    text-muted
                                  "
                                >
                                  <strong>
                                    Then:
                                  </strong>{' '}
                                  {criterion.then}
                                </p>

                              </div>
                            )
                          )}

                      </div>

                    </div>
                  )}

                </>
              ) : (

                <div
                  className="
                    flex
                    min-h-[220px]
                    items-center
                    justify-center
                    rounded-2xl
                    border
                    border-dashed
                    border-white/[.08]
                    text-center
                  "
                >

                  <div>

                    <FileText
                      className="
                        mx-auto
                        h-6 w-6
                        text-faint
                      "
                    />

                    <p
                      className="
                        mt-3
                        text-xs
                        text-muted
                      "
                    >
                      Run analysis to generate
                      the user story.
                    </p>

                  </div>

                </div>

              )}

            </div>

          </Card>

        </div>
      )}

    </div>
  )
}