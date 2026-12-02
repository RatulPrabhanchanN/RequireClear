export type BackendRequirement = {
  id: number
  ref_id: string
  title: string
  text: string
  module: string
  type: string
  priority: string
  status: string
  quality_score: number
  author: string
  updated_at: string
}

export type AnalysisResult = {
  requirement_id?: number | null
  quality_score: number
  sub_scores: {
    label: string
    value: number
    description: string
  }[]
  issues: {
    id: string
    severity: string
    category: string
    description: string
    span?: string | null
  }[]
  improved_text: string
  rationale: string[]
  story: {
    persona: string
    action: string
    benefit: string
    acceptanceCriteria: {
      id: string
      given: string
      when: string
      then: string
    }[]
  }
  ai_mode: string
  model: string
}

export type AnalyticsModule = {
  module: string
  totalRequirements: number
  avgScore: number
  flagged: number
}

export type Summary = {
  requirements: number
  average_score: number
  flagged: number
  coverage: number
  quality_distribution: { label: string; value: number }[]
  issue_breakdown: { label: string; value: number }[]
  quality_trend: { label: string; value: number }[]
  [key: string]: any
}

const API_BASE = (
  import.meta.env.VITE_API_BASE_URL || '/api'
).replace(/\/$/, '')

const LOCAL_KEY = 'requireclear.local.requirements.v4'
const LOCAL_ANALYSIS_KEY = 'requireclear.local.analyses.v4'

async function request<T>(
  path: string,
  init?: RequestInit,
  timeoutMs = 30000
): Promise<T> {
  const controller = new AbortController()

  const timer = window.setTimeout(
    () => controller.abort(),
    timeoutMs
  )

  try {
    const response = await fetch(`${API_BASE}${path}`, {
      ...init,
      signal: controller.signal,
      headers:
        init?.body instanceof FormData
          ? { ...(init.headers || {}) }
          : {
              'Content-Type': 'application/json',
              ...(init?.headers || {})
            }
    })

    if (!response.ok) {
      let detail = ''

      try {
        const data = await response.json()
        detail = data?.detail || ''
      } catch {
        // Ignore invalid error bodies.
      }

      throw new Error(
        `${response.status} ${detail || response.statusText}`
      )
    }

    return await response.json()
  } catch (error) {
    if (
      error instanceof DOMException &&
      error.name === 'AbortError'
    ) {
      throw new Error('Request timed out. Please try again.')
    }

    throw error
  } finally {
    window.clearTimeout(timer)
  }
}

/* ======================================================
   LOCAL STORAGE
====================================================== */

function readLocalRequirements(): BackendRequirement[] {
  try {
    const current = localStorage.getItem(LOCAL_KEY)

    if (current) {
      return JSON.parse(current)
    }

    const old = localStorage.getItem(
      'requireclear.local.requirements.v2'
    )

    if (old) {
      const parsed = JSON.parse(old)

      localStorage.setItem(
        LOCAL_KEY,
        JSON.stringify(parsed)
      )

      return parsed
    }

    return []
  } catch {
    return []
  }
}

function writeLocalRequirements(
  rows: BackendRequirement[]
) {
  localStorage.setItem(
    LOCAL_KEY,
    JSON.stringify(rows)
  )
}

function readLocalAnalyses(): Record<
  string,
  AnalysisResult
> {
  try {
    const current = localStorage.getItem(
      LOCAL_ANALYSIS_KEY
    )

    if (current) {
      return JSON.parse(current)
    }

    const old = localStorage.getItem(
      'requireclear.local.analyses.v2'
    )

    if (old) {
      const parsed = JSON.parse(old)

      localStorage.setItem(
        LOCAL_ANALYSIS_KEY,
        JSON.stringify(parsed)
      )

      return parsed
    }

    return {}
  } catch {
    return {}
  }
}

function writeLocalAnalyses(
  analyses: Record<string, AnalysisResult>
) {
  localStorage.setItem(
    LOCAL_ANALYSIS_KEY,
    JSON.stringify(analyses)
  )
}

/* ======================================================
   LOCAL REQUIRECLEAR INTELLIGENCE
====================================================== */

function localAnalyze(
  text: string,
  title = 'Untitled requirement'
): AnalysisResult {
  const clean = text.trim()
  const lower = clean.toLowerCase()

  const words = clean
    .split(/\s+/)
    .filter(Boolean)
    .length

  const vagueWords = [
    'reasonable',
    'quickly',
    'fast',
    'soon',
    'appropriate',
    'appropriately',
    'easy',
    'user-friendly',
    'etc',
    'somehow',
    'optimal',
    'seamless',
    'few',
    'many',
    'simple',
    'efficient'
  ]

  const found = vagueWords.filter(
    word => lower.includes(word)
  )

  const issues: AnalysisResult['issues'] = []

  if (found.length > 0) {
    issues.push({
      id: 'ISS-001',
      severity: found.length >= 2
        ? 'critical'
        : 'warning',
      category: 'Ambiguity',
      description:
        `Subjective wording detected: ${found
          .slice(0, 4)
          .join(', ')}. These terms can be interpreted differently by developers and testers.`,
      span: found[0]
    })
  }

  if (words < 12) {
    issues.push({
      id: 'ISS-002',
      severity: 'warning',
      category: 'Completeness',
      description:
        'The requirement is too short to clearly define the actor, trigger, behavior, outcome and relevant boundaries.',
      span: null
    })
  }

  if (!/\b(shall|must|should|will)\b/i.test(clean)) {
    issues.push({
      id: 'ISS-003',
      severity: 'warning',
      category: 'Testability',
      description:
        'The requirement does not clearly express an enforceable system behavior.',
      span: null
    })
  }

  if (!/\b(when|if|after|before|within|once|upon|until)\b/i.test(clean)) {
    issues.push({
      id: 'ISS-004',
      severity: 'minor',
      category: 'Completeness',
      description:
        'No explicit trigger, timing condition or boundary is defined.',
      span: null
    })
  }

  if (!/\b(user|customer|admin|system|service|operator)\b/i.test(clean)) {
    issues.push({
      id: 'ISS-005',
      severity: 'minor',
      category: 'Completeness',
      description:
        'The responsible actor or system component is not explicitly identified.',
      span: null
    })
  }

  if (!/\b(\d+|seconds?|minutes?|hours?|days?|percent|percentage|milliseconds?|max(?:imum)?|min(?:imum)?|limit)\b/i.test(clean)) {
    issues.push({
      id: 'ISS-006',
      severity: 'minor',
      category: 'Measurability',
      description:
        'The requirement does not contain an obvious measurable threshold, limit or target.',
      span: null
    })
  }

  let score = 90

  score -= found.length * 13

  if (words < 12) {
    score -= 18
  } else if (words < 25) {
    score -= 8
  }

  score -= Math.min(
    issues.length * 3,
    18
  )

  score = Math.max(
    20,
    Math.min(96, score)
  )

  const clarity = Math.max(
    20,
    Math.min(98, score + 4)
  )

  const completeness = Math.max(
    20,
    Math.min(98, score - 2)
  )

  const testability = Math.max(
    20,
    Math.min(98, score - 4)
  )

  const consistency = Math.max(
    20,
    Math.min(98, score + 6)
  )

  let improved = clean.replace(
    /[.\s]+$/,
    ''
  )

  if (issues.length > 0) {
    improved +=
      '. The system shall explicitly define the responsible actor, triggering condition, measurable threshold or time limit, expected outcome, and relevant boundary or failure behavior so the requirement can be objectively verified.'
  }

  return {
    quality_score: score,

    sub_scores: [
      {
        label: 'Clarity',
        value: clarity,
        description:
          'How precise and understandable the requirement is.'
      },
      {
        label: 'Completeness',
        value: completeness,
        description:
          'Whether actors, behavior, outcomes and boundaries are specified.'
      },
      {
        label: 'Testability',
        value: testability,
        description:
          'Whether the requirement can be verified with objective tests.'
      },
      {
        label: 'Consistency',
        value: consistency,
        description:
          'Whether the wording avoids conflicting interpretations.'
      }
    ],

    issues,

    improved_text: improved,

    rationale: [
      'Detects subjective or underspecified language before implementation.',
      'Makes the expected behavior easier for engineering and QA teams to verify.',
      'Adds measurable conditions without changing the original business intent.'
    ],

    story: {
      persona: 'user',
      action:
        `complete the behavior described by "${title}"`,
      benefit:
        'the expected system behavior is predictable and testable',

      acceptanceCriteria: [
        {
          id: 'AC-01',
          given:
            'the required preconditions are satisfied',
          when:
            'the user triggers the requirement behavior',
          then:
            'the system produces the specified outcome'
        },
        {
          id: 'AC-02',
          given:
            'an invalid or boundary condition occurs',
          when:
            'the user attempts the behavior',
          then:
            'the system responds according to the defined requirement rules'
        },
        {
          id: 'AC-03',
          given:
            'the requirement is evaluated by QA',
          when:
            'the defined success criteria are tested',
          then:
            'the behavior can be objectively verified'
        }
      ]
    },

    ai_mode: 'local-fallback',
    model: 'RequireClear Quality Engine'
  }
}

/* ======================================================
   HEALTH
====================================================== */

export async function getHealth() {
  try {
    return await request<any>(
      '/health',
      undefined,
      5000
    )
  } catch {
    return {
      status: 'offline',
      database: 'local',
      ai: 'local-fallback'
    }
  }
}

/* ======================================================
   REQUIREMENTS
====================================================== */

export async function getRequirements() {
  const local = readLocalRequirements()

  try {
    const remote =
      await request<BackendRequirement[]>(
        '/requirements'
      )

    const remoteRefs = new Set(
      remote.map(item => item.ref_id)
    )

    const merged = [
      ...remote,
      ...local.filter(
        item => !remoteRefs.has(item.ref_id)
      )
    ]

    return merged.sort(
      (a, b) =>
        a.ref_id.localeCompare(
          b.ref_id,
          undefined,
          { numeric: true }
        )
    )
  } catch {
    return local.sort(
      (a, b) =>
        a.ref_id.localeCompare(
          b.ref_id,
          undefined,
          { numeric: true }
        )
    )
  }
}

export async function getRequirement(
  id: number | string
) {
  try {
    return await request<BackendRequirement>(
      `/requirements/${encodeURIComponent(String(id))}`
    )
  } catch {
    const local =
      readLocalRequirements().find(
        item =>
          String(item.id) === String(id)
      )

    if (!local) {
      throw new Error('Requirement not found')
    }

    return local
  }
}

export async function getRequirementByRef(
  refId: string
) {
  try {
    return await request<BackendRequirement>(
      `/requirements/by-ref/${encodeURIComponent(refId)}`
    )
  } catch {
    const local =
      readLocalRequirements().find(
        item => item.ref_id === refId
      )

    if (!local) {
      throw new Error('Requirement not found')
    }

    return local
  }
}

/* ======================================================
   CREATE
====================================================== */

export async function createRequirement(
  payload: {
    title: string
    text: string
    module?: string
    type?: string
    priority?: string
    author?: string
  }
) {
  try {
    const created =
      await request<BackendRequirement>(
        '/requirements',
        {
          method: 'POST',
          body: JSON.stringify(payload)
        }
      )

    const local =
      readLocalRequirements()

    writeLocalRequirements([
      ...local.filter(
        item =>
          item.ref_id !== created.ref_id
      ),
      created
    ])

    return created
  } catch {
    const rows =
      readLocalRequirements()

    const numbers =
      rows
        .map(item =>
          Number(
            item.ref_id.replace(/\D/g, '')
          )
        )
        .filter(Number.isFinite)

    const nextNumber =
      Math.max(0, ...numbers) + 1

    const requirement:
      BackendRequirement = {
      id: Date.now(),

      ref_id:
        `REQ-${String(nextNumber).padStart(3, '0')}`,

      title:
        payload.title.trim(),

      text:
        payload.text.trim(),

      module:
        payload.module || 'General',

      type:
        payload.type || 'functional',

      priority:
        payload.priority || 'medium',

      status:
        'unreviewed',

      quality_score:
        0,

      author:
        payload.author || 'Product Team',

      updated_at:
        new Date().toISOString()
    }

    writeLocalRequirements([
      ...rows,
      requirement
    ])

    return requirement
  }
}

/* ======================================================
   UPDATE
====================================================== */

export async function updateRequirement(
  id: number | string,
  payload: {
    status?: string
    priority?: string
    title?: string
    text?: string
  }
) {
  try {
    const updated =
      await request<BackendRequirement>(
        `/requirements/${encodeURIComponent(String(id))}`,
        {
          method: 'PATCH',
          body: JSON.stringify(payload)
        }
      )

    const rows =
      readLocalRequirements()

    const index =
      rows.findIndex(
        item =>
          String(item.id) === String(id)
      )

    if (index >= 0) {
      rows[index] = updated
      writeLocalRequirements(rows)
    }

    return updated
  } catch {
    const rows =
      readLocalRequirements()

    const index =
      rows.findIndex(
        item =>
          String(item.id) === String(id)
      )

    if (index < 0) {
      throw new Error('Requirement not found')
    }

    rows[index] = {
      ...rows[index],
      ...payload,
      updated_at:
        new Date().toISOString()
    }

    writeLocalRequirements(rows)

    return rows[index]
  }
}

/* ======================================================
   DELETE
====================================================== */

export async function deleteRequirement(
  id: number | string
) {
  try {
    const result =
      await request<{
        ok: boolean
        deleted_id: number
      }>(
        `/requirements/${encodeURIComponent(String(id))}`,
        {
          method: 'DELETE'
        }
      )

    const rows =
      readLocalRequirements()

    writeLocalRequirements(
      rows.filter(
        item =>
          String(item.id) !== String(id)
      )
    )

    const analyses =
      readLocalAnalyses()

    delete analyses[String(id)]

    writeLocalAnalyses(analyses)

    return result
  } catch {
    const rows =
      readLocalRequirements()

    const next =
      rows.filter(
        item =>
          String(item.id) !== String(id)
      )

    if (next.length !== rows.length) {
      writeLocalRequirements(next)

      const analyses =
        readLocalAnalyses()

      delete analyses[String(id)]

      writeLocalAnalyses(analyses)

      return {
        ok: true,
        deleted_id: Number(id)
      }
    }

    throw new Error('Requirement not found')
  }
}

/* ======================================================
   ANALYSIS
====================================================== */

export async function getAnalysis(
  id: number | string
): Promise<AnalysisResult> {
  try {
    const result =
      await request<AnalysisResult>(
        `/requirements/${encodeURIComponent(String(id))}/analysis`
      )

    const analyses =
      readLocalAnalyses()

    analyses[String(id)] = result

    writeLocalAnalyses(analyses)

    return result
  } catch {
    const cached =
      readLocalAnalyses()[String(id)]

    if (cached) {
      return cached
    }

    const requirement =
      await getRequirement(id)

    const result =
      localAnalyze(
        requirement.text,
        requirement.title
      )

    result.requirement_id =
      requirement.id

    const analyses =
      readLocalAnalyses()

    analyses[String(requirement.id)] =
      result

    writeLocalAnalyses(analyses)

    return result
  }
}

export async function getAnalysisByRef(
  refId: string
) {
  const requirement =
    await getRequirementByRef(refId)

  return getAnalysis(requirement.id)
}

/* ======================================================
   AI ANALYSIS
====================================================== */

export async function analyzeRequirement(
  payload: {
    requirement_id?: number
    refId?: string
    text: string
    title?: string
  }
): Promise<AnalysisResult> {

  let requirementId =
    payload.requirement_id

  if (!requirementId && payload.refId) {
    try {
      const requirement =
        await getRequirementByRef(
          payload.refId
        )

      requirementId =
        requirement.id
    } catch {
      // Continue with local analysis.
    }
  }

  /*
   * Try the real FastAPI + Gemini pipeline first.
   */

  try {
    const result =
      await request<AnalysisResult>(
        '/requirements/analyze',
        {
          method: 'POST',
          body: JSON.stringify({
            requirement_id:
              requirementId,

            ref_id:
              payload.refId,

            title:
              payload.title,

            text:
              payload.text
          })
        },
        30000
      )

    if (
      !result ||
      typeof result.quality_score !== 'number'
    ) {
      throw new Error('Invalid AI response')
    }

    result.requirement_id =
      requirementId ??
      result.requirement_id ??
      null

    if (requirementId) {
      const analyses =
        readLocalAnalyses()

      analyses[String(requirementId)] =
        result

      writeLocalAnalyses(analyses)

      const rows =
        readLocalRequirements()

      const index =
        rows.findIndex(
          item =>
            String(item.id) ===
            String(requirementId)
        )

      if (index >= 0) {
        rows[index] = {
          ...rows[index],

          quality_score:
            result.quality_score,

          status:
            result.quality_score < 50
              ? 'flagged'
              : result.quality_score < 70
                ? 'needs-review'
                : 'approved',

          updated_at:
            new Date().toISOString()
        }

        writeLocalRequirements(rows)
      }
    }

    return result

  } catch {
    /*
     * Gemini/backend unavailable:
     * RequireClear local quality engine keeps
     * the product functional.
     */

    const result =
      localAnalyze(
        payload.text,
        payload.title || 'Untitled requirement'
      )

    result.requirement_id =
      requirementId ?? null

    if (requirementId) {
      const rows =
        readLocalRequirements()

      const index =
        rows.findIndex(
          item =>
            String(item.id) ===
            String(requirementId)
        )

      if (index >= 0) {
        rows[index] = {
          ...rows[index],

          quality_score:
            result.quality_score,

          status:
            result.quality_score < 50
              ? 'flagged'
              : result.quality_score < 70
                ? 'needs-review'
                : 'approved',

          updated_at:
            new Date().toISOString()
        }

        writeLocalRequirements(rows)
      }

      const analyses =
        readLocalAnalyses()

      analyses[String(requirementId)] =
        result

      writeLocalAnalyses(analyses)
    }

    return result
  }
}

/* ======================================================
   STORIES
====================================================== */

export async function getStories() {
  try {
    return await request<any[]>('/stories')
  } catch {
    const requirements =
      readLocalRequirements()

    const analyses =
      readLocalAnalyses()

    return Object.entries(analyses).map(
      ([id, analysis]) => {
        const requirement =
          requirements.find(
            item =>
              String(item.id) === String(id)
          )

        return {
          id,

          requirement_id:
            analysis.requirement_id ??
            Number(id),

          requirement_ref_id:
            requirement?.ref_id,

          requirement_title:
            requirement?.title,

          persona:
            analysis.story?.persona,

          action:
            analysis.story?.action,

          benefit:
            analysis.story?.benefit,

          acceptance_criteria:
            analysis.story?.acceptanceCriteria ||
            []
        }
      }
    )
  }
}

/* ======================================================
   TRACEABILITY
====================================================== */

export async function getTraceability() {
  try {
    return await request<any[]>(
      '/traceability'
    )
  } catch {
    const requirements =
      readLocalRequirements()

    const analyses =
      readLocalAnalyses()

    return requirements.map(
      requirement => {
        const analysis =
          analyses[
            String(requirement.id)
          ]

        return {
          requirement,

          analysis:
            analysis || null,

          issues:
            analysis?.issues || [],

          recommendation:
            analysis?.improved_text || null,

          story:
            analysis?.story || null,

          engineering_impact:
            analysis
              ? [
                  'Implementation should use measurable acceptance criteria.',
                  'QA can derive test cases from the generated scenarios.',
                  'Ambiguous wording should be resolved before development.'
                ]
              : []
        }
      }
    )
  }
}

/* ======================================================
   ANALYTICS
====================================================== */

export async function getSummary() {
  try {
    const remote =
      await request<any>(
        '/analytics/summary'
      )

    return {
      ...remote,

      requirements:
        Number(
          remote.requirements ??
          remote.totalRequirements ??
          0
        ),

      average_score:
        Number(
          remote.average_score ??
          remote.avgScore ??
          remote.avg_score ??
          0
        ),

      flagged:
        Number(
          remote.flagged ??
          remote.flaggedRequirements ??
          0
        ),

      coverage:
        Number(
          remote.coverage ??
          0
        ),

      quality_distribution:
        Array.isArray(
          remote.quality_distribution
        )
          ? remote.quality_distribution.map(
              (item: any) => ({
                label:
                  item?.label ??
                  item?.name ??
                  'Unknown',

                value:
                  Number(
                    item?.value ??
                    item?.count ??
                    0
                  )
              })
            )
          : [],

      issue_breakdown:
        Array.isArray(
          remote.issue_breakdown
        )
          ? remote.issue_breakdown.map(
              (item: any) => ({
                label:
                  item?.label ??
                  item?.category ??
                  'Other',

                value:
                  Number(
                    item?.value ??
                    item?.count ??
                    0
                  )
              })
            )
          : [],

      quality_trend:
        Array.isArray(
          remote.quality_trend
        )
          ? remote.quality_trend.map(
              (item: any) => ({
                label:
                  item?.label ??
                  item?.week ??
                  item?.name ??
                  'Review',

                value:
                  Number(
                    item?.value ??
                    item?.score ??
                    item?.avgScore ??
                    item?.avg_score ??
                    0
                  )
              })
            )
          : []
    }

  } catch {
    const rows =
      await getRequirements()

    const analyses =
      readLocalAnalyses()

    const scores =
      rows.map(
        requirement =>
          Number(
            analyses[
              String(requirement.id)
            ]?.quality_score ??
            requirement.quality_score ??
            0
          )
      )

    const analyzed =
      scores.filter(
        score => score > 0
      )

    const average =
      Math.round(
        analyzed.reduce(
          (sum, score) =>
            sum + score,
          0
        ) /
        Math.max(
          1,
          analyzed.length
        )
      )

    const flagged =
      rows.filter(
        requirement =>
          requirement.status === 'flagged' ||
          (
            analyses[
              String(requirement.id)
            ]?.issues || []
          ).some(
            (issue: any) =>
              issue.severity === 'critical' ||
              issue.severity === 'warning'
          )
      ).length

    const qualityDistribution = [
      {
        label: 'Excellent',
        value:
          scores.filter(
            score => score >= 80
          ).length
      },
      {
        label: 'Good',
        value:
          scores.filter(
            score =>
              score >= 65 &&
              score < 80
          ).length
      },
      {
        label: 'Review',
        value:
          scores.filter(
            score =>
              score >= 50 &&
              score < 65
          ).length
      },
      {
        label: 'Critical',
        value:
          scores.filter(
            score =>
              score > 0 &&
              score < 50
          ).length
      }
    ]

    const issueMap:
      Record<string, number> = {}

    Object.values(
      analyses
    ).forEach(
      analysis => {
        ;(
          analysis.issues || []
        ).forEach(
          (issue: any) => {
            const category =
              issue?.category ||
              'Other'

            issueMap[category] =
              (issueMap[category] || 0) + 1
          }
        )
      }
    )

    const qualityTrend =
      rows
        .slice()
        .sort(
          (a, b) =>
            a.updated_at.localeCompare(
              b.updated_at
            )
        )
        .slice(-10)
        .map(
          requirement => ({
            label:
              requirement.ref_id,

            value:
              Number(
                analyses[
                  String(requirement.id)
                ]?.quality_score ??
                requirement.quality_score ??
                0
              )
          })
        )

    return {
      requirements:
        rows.length,

      average_score:
        average,

      flagged,

      coverage:
        Math.round(
          rows.filter(
            requirement =>
              Boolean(
                analyses[
                  String(requirement.id)
                ]
              )
          ).length /
          Math.max(
            1,
            rows.length
          ) *
          100
        ),

      quality_distribution:
        qualityDistribution,

      issue_breakdown:
        Object.entries(
          issueMap
        )
          .map(
            ([label, value]) => ({
              label,
              value
            })
          )
          .sort(
            (a, b) =>
              b.value - a.value
          ),

      quality_trend:
        qualityTrend.length
          ? qualityTrend
          : [
              {
                label: 'Current',
                value: average
              }
            ]
    }
  }
}

/* ======================================================
   MODULE ANALYTICS
====================================================== */

export async function getAnalyticsModules() {
  try {
    const remote =
      await request<any[]>(
        '/analytics/modules'
      )

    return remote.map(
      (item: any) => ({
        ...item,

        module:
          item?.module ??
          item?.name ??
          'General',

        totalRequirements:
          Number(
            item?.totalRequirements ??
            item?.requirements ??
            item?.count ??
            0
          ),

        avgScore:
          Number(
            item?.avgScore ??
            item?.avg_score ??
            item?.average_score ??
            0
          ),

        flagged:
          Number(
            item?.flagged ??
            0
          )
      })
    )

  } catch {
    const rows =
      await getRequirements()

    const analyses =
      readLocalAnalyses()

    const modules =
      Array.from(
        new Set(
          rows.map(
            row =>
              row.module ||
              'General'
          )
        )
      )

    return modules.map(
      module => {
        const moduleRows =
          rows.filter(
            row =>
              (
                row.module ||
                'General'
              ) === module
          )

        const scores =
          moduleRows.map(
            row =>
              Number(
                analyses[
                  String(row.id)
                ]?.quality_score ??
                row.quality_score ??
                0
              )
          )

        const analyzed =
          scores.filter(
            score => score > 0
          )

        return {
          module,

          totalRequirements:
            moduleRows.length,

          avgScore:
            Math.round(
              analyzed.reduce(
                (sum, score) =>
                  sum + score,
                0
              ) /
              Math.max(
                1,
                analyzed.length
              )
            ),

          flagged:
            moduleRows.filter(
              row =>
                row.status ===
                'flagged'
            ).length
        }
      }
    )
  }
}

export const getModuleHealth =
  getAnalyticsModules

/* ======================================================
   UPLOAD
====================================================== */

export async function uploadRequirements(
  file: File
) {
  const form =
    new FormData()

  form.append(
    'file',
    file
  )

  try {
    return await request<any>(
      '/requirements/upload',
      {
        method: 'POST',
        body: form
      },
      60000
    )
  } catch {
    const text =
      await file.text()

    const title =
      file.name
        .replace(
          /\.[^/.]+$/,
          ''
        )
        .replace(
          /[-_]/g,
          ' '
        )

    const requirement =
      await createRequirement({
        title,
        text
      })

    const analysis =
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

    return {
      requirement,
      analysis
    }
  }
}

export { API_BASE }
