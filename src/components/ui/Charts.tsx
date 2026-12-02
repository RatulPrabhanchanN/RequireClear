import { useMemo, useState } from 'react'

type ChartPoint = {
  label: string
  value: number
}

type BarItem = {
  label: string
  value: number
}

type QualityTrendProps = {
  data?: ChartPoint[]
}

type HBarListProps = {
  data?: BarItem[]
  items?: BarItem[]
  max?: number
}

type SparklineProps = {
  data?: Array<number | ChartPoint>
  points?: Array<number | ChartPoint>
  width?: number
  height?: number
  className?: string
}


/* =========================================================
   SPARKLINE
   Used by Overview KPI cards.
========================================================= */

export function Sparkline({
  data,
  points: pointsProp,
  width = 120,
  height = 34,
  className = '',
}: SparklineProps) {
  const values = useMemo(() => {
    const source = data || pointsProp || []
    const normalized = source
      .map((item) => {
        if (typeof item === 'number') {
          return Number.isFinite(item) ? item : 0
        }

        return Number.isFinite(Number(item?.value))
          ? Number(item.value)
          : 0
      })
      .slice(-20)

    if (normalized.length > 0) {
      return normalized
    }

    return [42, 46, 44, 51, 48, 57, 61]
  }, [data])

  const min = Math.min(...values)
  const max = Math.max(...values)
  const range = Math.max(1, max - min)

  const padding = 3

  const points = values.map((value, index) => {
    const x =
      values.length === 1
        ? width / 2
        : padding +
          (index / (values.length - 1)) *
            (width - padding * 2)

    const y =
      height -
      padding -
      ((value - min) / range) *
        (height - padding * 2)

    return { x, y }
  })

  const path = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    )
    .join(' ')

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      preserveAspectRatio="none"
      className={`h-full w-full overflow-visible ${className}`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="sparklineGradient"
          x1="0"
          y1="0"
          x2="1"
          y2="0"
        >
          <stop
            offset="0%"
            stopOpacity="0.55"
          />
          <stop
            offset="50%"
            stopOpacity="1"
          />
          <stop
            offset="100%"
            stopOpacity="0.7"
          />
        </linearGradient>

        <filter
          id="sparklineGlow"
          x="-50%"
          y="-50%"
          width="200%"
          height="200%"
        >
          <feGaussianBlur
            stdDeviation="2.5"
            result="blur"
          />

          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glow */}
      <path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="5"
        strokeOpacity="0.08"
        strokeLinecap="round"
        strokeLinejoin="round"
        filter="url(#sparklineGlow)"
        className="text-sky-400"
      />

      {/* Main line */}
      <path
        d={path}
        fill="none"
        stroke="url(#sparklineGradient)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-sky-300"
      />

      {/* End point */}
      {points.length > 0 && (
        <circle
          cx={points[points.length - 1].x}
          cy={points[points.length - 1].y}
          r="2.5"
          fill="currentColor"
          className="text-sky-300"
        />
      )}
    </svg>
  )
}


/* =========================================================
   QUALITY TREND
========================================================= */

export function QualityTrend({
  data = [],
}: QualityTrendProps) {
  const safeData = useMemo(() => {
    const normalized = data
      .map((item, index) => ({
        label: String(
          item?.label ?? `W${index + 1}`
        ),
        value: Number.isFinite(
          Number(item?.value)
        )
          ? Number(item.value)
          : 0,
      }))
      .slice(0, 20)

    if (normalized.length > 0) {
      return normalized
    }

    return [
      { label: 'W1', value: 68 },
      { label: 'W2', value: 71 },
      { label: 'W3', value: 69 },
      { label: 'W4', value: 74 },
      { label: 'W5', value: 76 },
      { label: 'W6', value: 79 },
      { label: 'W7', value: 81 },
    ]
  }, [data])

  const width = 900
  const height = 280
  const paddingX = 30
  const paddingY = 28

  const values = safeData.map(
    (item) => item.value
  )

  const minValue = Math.max(
    0,
    Math.floor(
      Math.min(...values) / 10
    ) *
      10 -
      10
  )

  const maxValue = Math.min(
    100,
    Math.ceil(
      Math.max(...values) / 10
    ) *
      10 +
      10
  )

  const range = Math.max(
    1,
    maxValue - minValue
  )

  const points = safeData.map(
    (item, index) => {
      const x =
        safeData.length === 1
          ? width / 2
          : paddingX +
            (index /
              (safeData.length - 1)) *
              (width - paddingX * 2)

      const y =
        height -
        paddingY -
        ((item.value - minValue) /
          range) *
          (height - paddingY * 2)

      return {
        ...item,
        x,
        y,
      }
    }
  )

  const linePath = points
    .map(
      (point, index) =>
        `${index === 0 ? 'M' : 'L'} ${point.x} ${point.y}`
    )
    .join(' ')

  const areaPath = points.length
    ? `
        ${linePath}
        L ${points[points.length - 1].x} ${height - paddingY}
        L ${points[0].x} ${height - paddingY}
        Z
      `
    : ''

  const [
    hovered,
    setHovered,
  ] = useState<number | null>(null)

  const hoveredPoint =
    hovered !== null
      ? points[hovered]
      : null

  return (
    <div className="relative h-full w-full select-none">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="h-[280px] w-full overflow-visible"
        onMouseLeave={() =>
          setHovered(null)
        }
      >
        <defs>
          <linearGradient
            id="requireClearArea"
            x1="0"
            y1="0"
            x2="0"
            y2="1"
          >
            <stop
              offset="0%"
              stopOpacity="0.24"
            />
            <stop
              offset="100%"
              stopOpacity="0"
            />
          </linearGradient>

          <linearGradient
            id="requireClearLine"
            x1="0"
            y1="0"
            x2="1"
            y2="0"
          >
            <stop
              offset="0%"
              stopOpacity="0.7"
            />
            <stop
              offset="50%"
              stopOpacity="1"
            />
            <stop
              offset="100%"
              stopOpacity="0.75"
            />
          </linearGradient>

          <filter
            id="requireClearGlow"
            x="-50%"
            y="-50%"
            width="200%"
            height="200%"
          >
            <feGaussianBlur
              stdDeviation="5"
              result="blur"
            />

            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* GRID */}

        {[0, 25, 50, 75, 100].map(
          (percentage) => {
            const y =
              height -
              paddingY -
              ((percentage - minValue) /
                range) *
                (height - paddingY * 2)

            if (
              y < paddingY ||
              y > height - paddingY
            ) {
              return null
            }

            return (
              <g key={percentage}>
                <line
                  x1={paddingX}
                  x2={width - paddingX}
                  y1={y}
                  y2={y}
                  stroke="currentColor"
                  strokeOpacity="0.07"
                  strokeDasharray="4 8"
                />

                <text
                  x={0}
                  y={y + 4}
                  fill="currentColor"
                  fillOpacity="0.35"
                  fontSize="10"
                >
                  {percentage}
                </text>
              </g>
            )
          }
        )}

        {/* AREA */}

        <path
          d={areaPath}
          fill="url(#requireClearArea)"
          className="text-sky-400"
        />

        {/* GLOW */}

        <path
          d={linePath}
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          strokeOpacity="0.08"
          filter="url(#requireClearGlow)"
          className="text-sky-400"
        />

        {/* MAIN LINE */}

        <path
          d={linePath}
          fill="none"
          stroke="url(#requireClearLine)"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-sky-300"
        />

        {/* INTERACTION POINTS */}

        {points.map(
          (point, index) => (
            <g key={index}>
              <circle
                cx={point.x}
                cy={point.y}
                r={
                  hovered === index
                    ? 6
                    : 3
                }
                fill="currentColor"
                className="
                  text-sky-300
                  transition-all
                  duration-150
                "
              />

              <circle
                cx={point.x}
                cy={point.y}
                r="22"
                fill="transparent"
                className="cursor-crosshair"
                onMouseEnter={() =>
                  setHovered(index)
                }
              />
            </g>
          )
        )}
      </svg>

      {/* LABELS */}

      <div
        className="
          mt-[-2px]
          flex
          justify-between
          px-7
          text-[9px]
          text-faint
        "
      >
        {safeData.map(
          (item, index) => {
            const show =
              safeData.length <= 8 ||
              index === 0 ||
              index ===
                safeData.length - 1 ||
              index %
                Math.ceil(
                  safeData.length / 6
                ) === 0

            return (
              <span
                key={index}
                className={
                  show
                    ? ''
                    : 'invisible'
                }
              >
                {item.label}
              </span>
            )
          }
        )}
      </div>

      {/* TOOLTIP */}

      {hoveredPoint && (
        <div
          className="
            pointer-events-none
            absolute
            right-4
            top-3
            z-20
            rounded-xl
            border
            border-white/[.1]
            bg-[#080d18]/95
            px-3
            py-2
            shadow-2xl
            backdrop-blur-xl
          "
        >
          <p
            className="
              text-[9px]
              uppercase
              tracking-[.12em]
              text-faint
            "
          >
            {hoveredPoint.label}
          </p>

          <p
            className="
              mt-1
              font-mono
              text-sm
              font-bold
              text-sky-200
            "
          >
            {Math.round(
              hoveredPoint.value
            )}

            <span
              className="
                ml-1
                text-[9px]
                font-normal
                text-faint
              "
            >
              / 100
            </span>
          </p>
        </div>
      )}
    </div>
  )
}


/* =========================================================
   HORIZONTAL BAR LIST
========================================================= */

export function HBarList({
  data,
  items,
  max: maxProp,
}: HBarListProps) {
  const safeData = useMemo(() => {
    const source = data || items || []
    return source
      .map((item, index) => ({
        label: String(
          item?.label ??
            `Item ${index + 1}`
        ),
        value: Number.isFinite(
          Number(item?.value)
        )
          ? Number(item.value)
          : 0,
      }))
      .filter(
        (item) =>
          item.label.trim()
      )
  }, [data, items])

  const [
    hovered,
    setHovered,
  ] = useState<string | null>(null)

  if (!safeData.length) {
    return (
      <div
        className="
          flex
          min-h-[180px]
          items-center
          justify-center
          rounded-2xl
          border
          border-dashed
          border-white/[.07]
          bg-white/[.015]
          text-xs
          text-faint
        "
      >
        No module data available
      </div>
    )
  }

  const maxValue = maxProp ?? Math.max(
    1,
    ...safeData.map(
      (item) => item.value
    )
  )

  return (
    <div className="space-y-4">
      {safeData.map(
        (item) => {
          const percentage =
            Math.max(
              0,
              Math.min(
                100,
                (item.value / maxValue) *
                  100
              )
            )

          const isHovered =
            hovered === item.label

          return (
            <div
              key={item.label}
              onMouseEnter={() =>
                setHovered(
                  item.label
                )
              }
              onMouseLeave={() =>
                setHovered(null)
              }
              className="
                group
                cursor-default
              "
            >
              <div
                className="
                  mb-2
                  flex
                  items-center
                  justify-between
                  gap-3
                "
              >
                <span
                  className="
                    min-w-0
                    truncate
                    text-[10px]
                    font-medium
                    text-muted
                    transition
                    group-hover:text-white
                  "
                >
                  {item.label}
                </span>

                <span
                  className="
                    shrink-0
                    font-mono
                    text-[10px]
                    font-semibold
                    text-sky-200
                  "
                >
                  {Math.round(
                    item.value
                  )}
                </span>
              </div>

              <div
                className="
                  relative
                  h-2
                  overflow-hidden
                  rounded-full
                  bg-white/[.055]
                "
              >
                <div
                  className="
                    absolute
                    inset-y-0
                    left-0
                    rounded-full
                    bg-gradient-to-r
                    from-sky-400
                    to-violet-400
                    transition-all
                    duration-700
                    ease-out
                  "
                  style={{
                    width:
                      `${percentage}%`,
                  }}
                />

                <div
                  className="
                    absolute
                    inset-y-0
                    left-0
                    rounded-full
                    bg-white/20
                    opacity-0
                    transition-opacity
                    group-hover:opacity-100
                  "
                  style={{
                    width:
                      `${percentage}%`,
                  }}
                />
              </div>

              {isHovered && (
                <p
                  className="
                    mt-1.5
                    text-[8px]
                    text-faint
                  "
                >
                  {Math.round(
                    item.value
                  )}{' '}
                  quality score
                </p>
              )}
            </div>
          )
        }
      )}
    </div>
  )
}