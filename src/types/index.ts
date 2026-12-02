export type RequirementStatus = 'unreviewed' | 'flagged' | 'improved' | 'approved'
export type RequirementPriority = 'low' | 'medium' | 'high' | 'critical'
export type RequirementType = 'functional' | 'non-functional' | 'business' | 'constraint'

export interface Requirement {
  id: string
  refId: string // e.g. REQ-014
  title: string
  text: string
  module: string
  type: RequirementType
  priority: RequirementPriority
  status: RequirementStatus
  qualityScore: number // 0-100
  author: string
  updatedAt: string // ISO date
  linkedStoryIds: string[]
}

export interface SubScore {
  label: string
  value: number // 0-100
  description: string
}

export type IssueSeverity = 'critical' | 'warning' | 'minor'

export interface DetectedIssue {
  id: string
  severity: IssueSeverity
  category: string
  description: string
  span?: string // the offending phrase, quoted from the requirement
}

export interface AnalysisResult {
  requirementId: string
  qualityScore: number
  subScores: SubScore[]
  issues: DetectedIssue[]
  improvedText: string
  rationale: string[]
}

export type StoryStatus = 'draft' | 'ready' | 'in-progress' | 'done'

export interface AcceptanceCriterion {
  id: string
  given: string
  when: string
  then: string
}

export interface UserStory {
  id: string
  refId: string // e.g. US-042
  title: string
  persona: string
  action: string
  benefit: string
  requirementId: string
  status: StoryStatus
  points: number
  acceptanceCriteria: AcceptanceCriterion[]
}

export type TraceLinkType = 'requirement-story' | 'story-test' | 'requirement-test'
export type TraceCoverageState = 'covered' | 'partial' | 'missing'

export interface TraceNode {
  id: string
  refId: string
  kind: 'requirement' | 'story' | 'test'
  title: string
  coverage: TraceCoverageState
}

export interface TraceLink {
  fromId: string
  toId: string
}

export interface QualityTrendPoint {
  label: string // e.g. week label
  avgScore: number
  reviewed: number
}

export interface IssueBreakdownItem {
  category: string
  count: number
}

export interface ModuleHealth {
  module: string
  totalRequirements: number
  avgScore: number
  flagged: number
}
