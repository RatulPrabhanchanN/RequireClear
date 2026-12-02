import type { QualityTrendPoint, IssueBreakdownItem, ModuleHealth } from '../types'

export const qualityTrend: QualityTrendPoint[] = [
  { label: 'Jun W1', avgScore: 58, reviewed: 9 },
  { label: 'Jun W3', avgScore: 61, reviewed: 12 },
  { label: 'Jul W1', avgScore: 64, reviewed: 14 },
  { label: 'Jul W3', avgScore: 63, reviewed: 11 },
  { label: 'Aug W1', avgScore: 67, reviewed: 15 },
  { label: 'Aug W3', avgScore: 70, reviewed: 18 },
  { label: 'Aug W5', avgScore: 66, reviewed: 15 },
]

export const issueBreakdown: IssueBreakdownItem[] = [
  { category: 'Unmeasurable qualifier', count: 23 },
  { category: 'Missing acceptance criteria', count: 17 },
  { category: 'Ambiguity', count: 14 },
  { category: 'Missing detail', count: 12 },
  { category: 'Vague scope', count: 8 },
  { category: 'Missing actor', count: 6 },
  { category: 'Non-requirement language', count: 4 },
]

export const moduleHealth: ModuleHealth[] = [
  { module: 'Checkout', totalRequirements: 4, avgScore: 59, flagged: 2 },
  { module: 'Authentication', totalRequirements: 3, avgScore: 91, flagged: 0 },
  { module: 'Payments', totalRequirements: 2, avgScore: 60, flagged: 1 },
  { module: 'Catalog', totalRequirements: 2, avgScore: 27, flagged: 1 },
  { module: 'Inventory', totalRequirements: 1, avgScore: 38, flagged: 1 },
  { module: 'Admin', totalRequirements: 1, avgScore: 21, flagged: 1 },
  { module: 'Account', totalRequirements: 1, avgScore: 85, flagged: 0 },
  { module: 'Notifications', totalRequirements: 1, avgScore: 46, flagged: 0 },
]
