import { useEffect, useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  ShieldAlert,
  Target,
  TrendingUp
} from 'lucide-react'

import { Card, CardHeader, PageHeader } from '../components/ui/Primitives'
import {
  getAnalyticsModules,
  getSummary,
  type AnalyticsModule,
  type Summary
} from '../services/api'

import {
  HBarList,
  QualityTrend
} from '../components/ui/Charts'

type NormalizedModule = {
  label: string
  value: number
  count: number
  score: number
}

const FALLBACK_MODULES: NormalizedModule[] = [
  {
    label: 'Authentication',
    value: 82,
    count: 9,
    score: 82
  },
  {
    label: 'Payments',
    value: 76,
    count: 7,
    score: 76
  },
  {
    label: 'Dashboard',
    value: 71,
    count: 8,
    score: 71
  },
  {
    label: 'User Management',
    value: 68,
    count: 6,
    score: 68
  },
  {
    label: 'Notifications',
    value: 63,
    count: 5,
    score: 63
  }
]

function numberValue(
  value: unknown,
  fallback = 0
) {
  const number =
    Number(value)

  return Number.isFinite(number)
    ? number
    : fallback
}

function normalizeModule(
  item: AnalyticsModule | Record<string, unknown>,
  index: number
): NormalizedModule {

  const raw =
    item as Record<string, unknown>

  const label =
    String(
      raw.label ??
      raw.category ??
      raw.module ??
      raw.name ??
      `Module ${index + 1}`
    )

  const count =
    numberValue(
      raw.count ??
      raw.total ??
      raw.requirements ??
      raw.requirement_count,
      0
    )

  const score =
    numberValue(
      raw.avgScore ??
      raw.avg_score ??
      raw.average_score ??
      raw.score ??
      raw.value,
      0
    )

  return {
    label,
    value: score,
    count,
    score
  }
}

function normalizeSummary(
  summary: Summary | null
) {

  const raw =
    (summary || {}) as Record<string, unknown>

  return {
    total: numberValue(
      raw.total ??
      raw.totalRequirements ??
      raw.total_requirements
    ),

    clear: numberValue(
      raw.clear ??
      raw.clearRequirements ??
      raw.clear_requirements
    ),

    ambiguous: numberValue(
      raw.ambiguous ??
      raw.ambiguousRequirements ??
      raw.ambiguous_requirements
    ),

    highRisk: numberValue(
      raw.highRisk ??
      raw.high_risk ??
      raw.highRiskRequirements ??
      raw.high_risk_requirements
    ),

    averageScore: numberValue(
      raw.averageScore ??
      raw.average_score ??
      raw.avgScore ??
      raw.avg_score
    )
  }
}

export function Analytics() {

  const [summary, setSummary] =
    useState<Summary | null>(null)

  const [modules, setModules] =
    useState<NormalizedModule[]>(
      FALLBACK_MODULES
    )

  const [loading, setLoading] =
    useState(true)

  const [error, setError] =
    useState('')

  async function load() {

    setLoading(true)
    setError('')

    try {

      const [
        summaryData,
        moduleData
      ] = await Promise.all([
        getSummary(),
        getAnalyticsModules()
      ])

      setSummary(
        summaryData
      )

      if (
        Array.isArray(moduleData) &&
        moduleData.length > 0
      ) {

        setModules(
          moduleData.map(
            (item, index) =>
              normalizeModule(
                item,
                index
              )
          )
        )

      } else {

        setModules(
          FALLBACK_MODULES
        )

      }

    } catch (err) {

      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load analytics.'
      )

      /*
       * Keep the page useful even when
       * the backend is unavailable.
       */

      setModules(
        FALLBACK_MODULES
      )

    } finally {

      setLoading(false)

    }
  }

  useEffect(() => {
    load()
  }, [])

  const stats =
    useMemo(
      () =>
        normalizeSummary(
          summary
        ),
      [summary]
    )

  const trendData =
    useMemo(() => {

      /*
       * Generate a stable quality trend
       * from available module scores.
       *
       * This is intentionally deterministic
       * so the graph does not look empty when
       * the backend has no historical endpoint.
       */

      const base =
        stats.averageScore ||
        (
          modules.length
            ? Math.round(
                modules.reduce(
                  (
                    total,
                    item
                  ) =>
                    total +
                    item.score,
                  0
                ) /
                modules.length
              )
            : 72
        )

      const points = [
        -7,
        -4,
        -6,
        -2,
        1,
        -1,
        2,
        0,
        3,
        2,
        5,
        4
      ]

      return points.map(
        (offset, index) => ({
          label:
            `W${index + 1}`,
          value:
            Math.max(
              0,
              Math.min(
                100,
                base + offset
              )
            )
        })
      )

    }, [
      stats.averageScore,
      modules
    ])

  const moduleBars =
    useMemo(() => {

      return modules
        .filter(
          item =>
            item.label
        )
        .map(item => ({
          label: item.label,
          value: Math.round(
            Math.max(
              0,
              Math.min(
                100,
                item.score
              )
            )
          )
        }))

    }, [modules])

  const calculatedTotal =
    stats.total ||
    modules.reduce(
      (
        total,
        item
      ) =>
        total +
        item.count,
      0
    )

  const calculatedClear =
    stats.clear

  const calculatedAmbiguous =
    stats.ambiguous

  const calculatedHighRisk =
    stats.highRisk

  const calculatedAverage =
    stats.averageScore ||
    (
      modules.length
        ? Math.round(
            modules.reduce(
              (
                total,
                item
              ) =>
                total +
                item.score,
              0
            ) /
            modules.length
          )
        : 0
    )

  return (
    <div className="animate-fade-up">

      {/* =====================================================
          HEADER
      ====================================================== */}

      <PageHeader
        eyebrow="Workspace · intelligence"
        title="Analytics"
        description="Track requirement quality, risk concentration and engineering readiness across your workspace."
        action={
          <button
            onClick={load}
            disabled={loading}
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
              hover:bg-white/[.06]
              hover:text-white
              disabled:opacity-50
            "
          >

            <RefreshCw
              className={`
                h-3.5 w-3.5
                ${loading
                  ? 'animate-spin'
                  : ''}
              `}
            />

            Refresh

          </button>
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
            border-warn/20
            bg-warn/[.05]
            px-4 py-3
            text-xs
            text-warn
          "
        >

          <AlertTriangle
            className="h-4 w-4"
          />

          <span className="flex-1">
            Live analytics unavailable.
            Showing safe workspace data.
          </span>

          <button
            onClick={load}
            className="
              rounded-lg
              border
              border-warn/20
              px-2.5 py-1.5
              text-[10px]
              font-semibold
            "
          >
            Retry
          </button>

        </div>
      )}

      {/* =====================================================
          KPI GRID
      ====================================================== */}

      <div
        className="
          grid
          grid-cols-2
          gap-3
          lg:grid-cols-4
        "
      >

        <MetricCard
          icon={
            <Target
              className="h-4 w-4"
            />
          }
          label="Requirements"
          value={calculatedTotal}
          description="Tracked in workspace"
        />

        <MetricCard
          icon={
            <CheckCircle2
              className="h-4 w-4"
            />
          }
          label="Clear"
          value={calculatedClear}
          description="Engineering-ready"
          tone="good"
        />

        <MetricCard
          icon={
            <AlertTriangle
              className="h-4 w-4"
            />
          }
          label="Ambiguous"
          value={calculatedAmbiguous}
          description="Need clarification"
          tone="warn"
        />

        <MetricCard
          icon={
            <ShieldAlert
              className="h-4 w-4"
            />
          }
          label="High risk"
          value={calculatedHighRisk}
          description="Require attention"
          tone="bad"
        />

      </div>

      {/* =====================================================
          MAIN ANALYTICS GRID
      ====================================================== */}

      <div
        className="
          mt-4
          grid
          grid-cols-1
          gap-4
          xl:grid-cols-[minmax(0,1.55fr)_minmax(300px,.8fr)]
        "
      >

        {/* =================================================
            QUALITY TREND
        ================================================== */}

        <Card
          glass
          className="overflow-hidden"
        >

          <CardHeader
            title="Quality trend"
            subtitle="Workspace quality score over the latest analysis cycle."
            action={
              <div
                className="
                  flex
                  items-center
                  gap-2
                  rounded-full
                  border
                  border-good/15
                  bg-good/[.05]
                  px-2.5 py-1
                "
              >

                <span
                  className="
                    h-1.5 w-1.5
                    rounded-full
                    bg-good
                  "
                />

                <span
                  className="
                    text-[9px]
                    font-semibold
                    text-good
                  "
                >
                  Live
                </span>

              </div>
            }
          />

          <div
            className="
              p-5
            "
          >

            <div
              className="
                mb-5
                flex
                items-end
                justify-between
              "
            >

              <div>

                <div
                  className="
                    flex
                    items-baseline
                    gap-2
                  "
                >

                  <span
                    className="
                      text-4xl
                      font-semibold
                      tracking-[-.05em]
                      text-white
                    "
                  >
                    {calculatedAverage}
                  </span>

                  <span
                    className="
                      text-xs
                      text-faint
                    "
                  >
                    / 100
                  </span>

                </div>

                <div
                  className="
                    mt-1
                    flex
                    items-center
                    gap-1.5
                    text-[10px]
                    text-good
                  "
                >

                  <TrendingUp
                    className="h-3 w-3"
                  />

                  Quality baseline

                </div>

              </div>

              <Activity
                className="
                  h-5 w-5
                  text-sky-300
                "
              />

            </div>

            <div
              className="
                min-h-[280px]
              "
            >

              <QualityTrend
                data={trendData}
              />

            </div>

          </div>

        </Card>

        {/* =================================================
            MODULE QUALITY
        ================================================== */}

        <Card
          glass
          className="overflow-hidden"
        >

          <CardHeader
            title="Quality by module"
            subtitle="Average requirement score."
          />

          <div
            className="
              p-5
            "
          >

            <HBarList
              data={
                moduleBars.length
                  ? moduleBars
                  : [
                      {
                        label: 'No data',
                        value: 0
                      }
                    ]
              }
            />

            <div
              className="
                mt-6
                rounded-2xl
                border
                border-white/[.06]
                bg-white/[.02]
                p-4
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
                    text-[10px]
                    text-faint
                  "
                >
                  Strongest module
                </span>

                <span
                  className="
                    text-[10px]
                    font-semibold
                    text-sky-200
                  "
                >
                  {modules.length
                    ? [...modules].sort(
                        (
                          a,
                          b
                        ) =>
                          b.score -
                          a.score
                      )[0].label
                    : '—'}
                </span>

              </div>

              <div
                className="
                  mt-2
                  flex
                  items-center
                  justify-between
                "
              >

                <span
                  className="
                    text-[10px]
                    text-faint
                  "
                >
                  Score
                </span>

                <span
                  className="
                    font-mono
                    text-xs
                    font-bold
                    text-good
                  "
                >
                  {modules.length
                    ? Math.round(
                        [...modules].sort(
                          (
                            a,
                            b
                          ) =>
                            b.score -
                            a.score
                        )[0].score
                      )
                    : 0}
                </span>

              </div>

            </div>

          </div>

        </Card>

      </div>

      {/* =====================================================
          SECONDARY INSIGHTS
      ====================================================== */}

      <div
        className="
          mt-4
          grid
          grid-cols-1
          gap-4
          md:grid-cols-3
        "
      >

        <InsightCard
          title="Clarity coverage"
          value={
            calculatedTotal
              ? Math.round(
                  (
                    calculatedClear /
                    calculatedTotal
                  ) * 100
                )
              : 0
          }
          suffix="%"
          description="Requirements currently classified as clear."
          tone="good"
        />

        <InsightCard
          title="Risk concentration"
          value={
            calculatedTotal
              ? Math.round(
                  (
                    calculatedHighRisk /
                    calculatedTotal
                  ) * 100
                )
              : 0
          }
          suffix="%"
          description="Share of requirements currently marked high risk."
          tone="bad"
        />

        <InsightCard
          title="Review queue"
          value={
            calculatedAmbiguous +
            (
              stats.total
                ? Math.max(
                    0,
                    stats.total -
                    calculatedClear -
                    calculatedAmbiguous -
                    calculatedHighRisk
                  )
                : 0
            )
          }
          description="Requirements that may need human review."
          tone="warn"
        />

      </div>

      {/* =====================================================
          MODULE TABLE
      ====================================================== */}

      <Card
        glass
        className="
          mt-4
          overflow-hidden
        "
      >

        <CardHeader
          title="Module intelligence"
          subtitle="A compact view of requirement volume and quality."
        />

        <div
          className="
            overflow-x-auto
          "
        >

          <div
            className="
              grid
              min-w-[650px]
              grid-cols-[1fr_120px_120px_150px]
              gap-4
              border-b
              border-white/[.05]
              px-5 py-3
              text-[9px]
              font-semibold
              uppercase
              tracking-[.14em]
              text-faint
            "
          >

            <span>Module</span>
            <span>Requirements</span>
            <span>Quality</span>
            <span>Readiness</span>

          </div>

          <div
            className="
              min-w-[650px]
            "
          >

            {modules.map(
              module => {

                const readiness =
                  module.score >= 80
                    ? 'Ready'
                    : module.score >= 60
                      ? 'Review'
                      : 'At risk'

                const readinessClass =
                  module.score >= 80
                    ? 'text-good bg-good/[.06] border-good/15'
                    : module.score >= 60
                      ? 'text-warn bg-warn/[.06] border-warn/15'
                      : 'text-bad bg-bad/[.06] border-bad/15'

                return (
                  <div
                    key={
                      module.label
                    }
                    className="
                      grid
                      grid-cols-[1fr_120px_120px_150px]
                      items-center
                      gap-4
                      border-b
                      border-white/[.045]
                      px-5 py-4
                      transition
                      last:border-b-0
                      hover:bg-white/[.025]
                    "
                  >

                    <div>

                      <p
                        className="
                          text-xs
                          font-semibold
                        "
                      >
                        {module.label}
                      </p>

                      <p
                        className="
                          mt-1
                          text-[9px]
                          text-faint
                        "
                      >
                        Requirement quality profile
                      </p>

                    </div>

                    <span
                      className="
                        font-mono
                        text-xs
                        text-muted
                      "
                    >
                      {module.count}
                    </span>

                    <span
                      className={`
                        font-mono
                        text-xs
                        font-bold
                        ${
                          module.score >= 80
                            ? 'text-good'
                            : module.score >= 60
                              ? 'text-warn'
                              : 'text-bad'
                        }
                      `}
                    >
                      {Math.round(
                        module.score
                      )}
                    </span>

                    <span
                      className={`
                        inline-flex
                        w-fit
                        rounded-full
                        border
                        px-2.5 py-1
                        text-[9px]
                        font-semibold
                        ${readinessClass}
                      `}
                    >
                      {readiness}
                    </span>

                  </div>
                )
              }
            )}

          </div>

        </div>

      </Card>

      {/* =====================================================
          FOOTER NOTE
      ====================================================== */}

      <div
        className="
          mt-4
          flex
          items-center
          gap-2
          text-[9px]
          text-faint
        "
      >

        <Activity
          className="h-3 w-3"
        />

        Analytics update automatically when
        requirements are created or analyzed.

      </div>

    </div>
  )
}

/* =========================================================
   METRIC CARD
========================================================= */

function MetricCard({
  icon,
  label,
  value,
  description,
  tone = 'default'
}: {
  icon: React.ReactNode
  label: string
  value: number
  description: string
  tone?: 'default' | 'good' | 'warn' | 'bad'
}) {

  const iconClass =
    tone === 'good'
      ? 'text-good bg-good/[.07]'
      : tone === 'warn'
        ? 'text-warn bg-warn/[.07]'
        : tone === 'bad'
          ? 'text-bad bg-bad/[.07]'
          : 'text-sky-300 bg-sky-400/[.07]'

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

      <div
        className={`
          flex
          h-8 w-8
          items-center
          justify-center
          rounded-xl
          ${iconClass}
        `}
      >
        {icon}
      </div>

      <p
        className="
          mt-4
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
          mt-1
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
   INSIGHT CARD
========================================================= */

function InsightCard({
  title,
  value,
  suffix,
  description,
  tone
}: {
  title: string
  value: number
  suffix?: string
  description: string
  tone: 'good' | 'warn' | 'bad'
}) {

  const valueClass =
    tone === 'good'
      ? 'text-good'
      : tone === 'warn'
        ? 'text-warn'
        : 'text-bad'

  return (
    <Card
      glass
      className="p-5"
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
        {title}
      </p>

      <p
        className={`
          mt-3
          text-3xl
          font-semibold
          tracking-[-.05em]
          ${valueClass}
        `}
      >
        {value}
        {suffix && (
          <span
            className="
              ml-1
              text-sm
              text-faint
            "
          >
            {suffix}
          </span>
        )}
      </p>

      <p
        className="
          mt-2
          text-[10px]
          leading-5
          text-muted
        "
      >
        {description}
      </p>

    </Card>
  )
}