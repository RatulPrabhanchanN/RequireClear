import type { AnalysisResult } from '../types'

export const analysisByRequirement: Record<string, AnalysisResult> = {
  r1: {
    requirementId: 'r1',
    qualityScore: 42,
    subScores: [
      { label: 'Clarity', value: 48, description: 'Terms like "reasonable" are open to interpretation.' },
      { label: 'Completeness', value: 30, description: 'No cancellation window, refund path, or exceptions stated.' },
      { label: 'Testability', value: 22, description: 'Cannot write a pass/fail test without a defined time bound.' },
      { label: 'Consistency', value: 68, description: 'Does not conflict with other checkout requirements on file.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Ambiguity', description: 'The phrase gives no measurable time bound for cancellation eligibility.', span: 'reasonable time frame' },
      { id: 'i2', severity: 'critical', category: 'Missing acceptance criteria', description: 'No condition is defined for what happens after the window closes.' },
      { id: 'i3', severity: 'warning', category: 'Missing actor', description: 'Does not specify whether "users" includes guest checkout customers.' },
      { id: 'i4', severity: 'minor', category: 'Style', description: 'Modal verb "should" is weaker than "shall" used elsewhere in this module.' },
    ],
    improvedText:
      'The system shall allow a signed-in or guest user to cancel an order within 60 minutes of placing it, provided the order has not yet entered "processing" status. After the window closes, the system shall reject the cancellation request and display a message directing the user to the returns flow.',
    rationale: [
      'Replaced "reasonable time frame" with a fixed 60-minute window sourced from the Checkout module\u2019s SLA doc.',
      'Added an explicit boundary condition (order status) so the rule is testable at any point in the order lifecycle.',
      'Specified the fallback behavior once the window has closed, closing the completeness gap.',
      'Clarified actor scope to include guest users, matching REQ-007.',
    ],
  },
  r3: {
    requirementId: 'r3',
    qualityScore: 38,
    subScores: [
      { label: 'Clarity', value: 40, description: '"Fast enough" and "rarely" are subjective, unmeasurable qualifiers.' },
      { label: 'Completeness', value: 35, description: 'No sync interval, batch size, or failure-handling behavior given.' },
      { label: 'Testability', value: 25, description: 'No threshold exists to verify against in a test case.' },
      { label: 'Consistency', value: 55, description: 'Loosely related to REQ-060\u2019s similarly vague performance language.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Unmeasurable qualifier', description: 'No numeric threshold is given for "fast enough" or "rarely".', span: 'fast enough' },
      { id: 'i2', severity: 'critical', category: 'Missing detail', description: 'Sync mechanism (polling vs. event-driven) is not specified.' },
      { id: 'i3', severity: 'warning', category: 'Missing failure case', description: 'No behavior defined for when a sync fails or the warehouse feed is delayed.' },
    ],
    improvedText:
      'The inventory service shall reflect warehouse stock changes in the customer-facing catalog within 90 seconds of the warehouse event being published. If a sync fails, the service shall retry with exponential backoff and flag the affected SKU as "availability unconfirmed" after 3 failed attempts.',
    rationale: [
      'Converted the vague latency claim into a 90-second bound derived from the warehouse event SLA.',
      'Added explicit retry and degraded-state behavior to cover the failure path.',
      'Made the requirement independently testable without referencing customer perception.',
    ],
  },
  r5: {
    requirementId: 'r5',
    qualityScore: 29,
    subScores: [
      { label: 'Clarity', value: 32, description: '"Quickly" and "appropriately" are undefined qualifiers.' },
      { label: 'Completeness', value: 20, description: 'No refund timeframe, notification channel, or trigger event stated.' },
      { label: 'Testability', value: 18, description: 'No measurable pass condition exists.' },
      { label: 'Consistency', value: 45, description: 'Overlaps with REQ-039\u2019s payment-provider integration without cross-reference.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Unmeasurable qualifier', description: 'No SLA is defined for "quickly".', span: 'processed quickly' },
      { id: 'i2', severity: 'critical', category: 'Missing detail', description: 'Notification channel (email, SMS, in-app) is not specified.', span: 'notified appropriately' },
      { id: 'i3', severity: 'warning', category: 'Missing trigger', description: 'Does not state what initiates a refund (cancellation, return, dispute).' },
      { id: 'i4', severity: 'minor', category: 'Traceability', description: 'Should reference the payment provider requirement (REQ-039) it depends on.' },
    ],
    improvedText:
      'When a refund is approved, the system shall initiate the transaction with the payment provider within 5 minutes and shall email the customer a confirmation containing the refund amount and expected posting date (3\u20135 business days), per the provider integration defined in REQ-039.',
    rationale: [
      'Defined a concrete 5-minute initiation SLA and a realistic posting window customers can be told about.',
      'Specified email as the notification channel and the required message content.',
      'Linked the requirement to REQ-039 to make the payment-provider dependency explicit.',
    ],
  },
  r7: {
    requirementId: 'r7',
    qualityScore: 35,
    subScores: [
      { label: 'Clarity', value: 33, description: '"Relevant" and "noticeable delay" are not defined against any metric.' },
      { label: 'Completeness', value: 30, description: 'No ranking criteria or performance budget specified.' },
      { label: 'Testability', value: 28, description: 'Relevance cannot be scored without a defined method.' },
      { label: 'Consistency', value: 60, description: 'Shares the same vague performance pattern as REQ-033.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Unmeasurable qualifier', description: 'No latency budget is defined for search response time.', span: 'without noticeable delay' },
      { id: 'i2', severity: 'warning', category: 'Ambiguity', description: 'Relevance criteria (title match, category, popularity) are not defined.', span: 'relevant to what the user is looking for' },
      { id: 'i3', severity: 'minor', category: 'Missing scope', description: 'Does not state whether this applies to autocomplete, full search, or both.' },
    ],
    improvedText:
      'Search results shall return within 400ms at the 95th percentile for queries against the product catalog, ranked by a weighted score of title match, category match, and 30-day sales velocity, in that order of precedence.',
    rationale: [
      'Replaced "noticeable delay" with a p95 latency budget the performance team already tracks.',
      'Defined a concrete, ordered relevance ranking so results can be evaluated deterministically.',
      'Scoped the requirement to catalog search specifically.',
    ],
  },
  r9: {
    requirementId: 'r9',
    qualityScore: 21,
    subScores: [
      { label: 'Clarity', value: 15, description: '"Stuff" and "reporting purposes" give no indication of scope.' },
      { label: 'Completeness', value: 12, description: 'No data fields, format, or access control described.' },
      { label: 'Testability', value: 20, description: 'Nothing measurable to verify.' },
      { label: 'Consistency', value: 40, description: 'No conflicts, but nothing to check consistency against either.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Vague scope', description: 'Does not name what entity or data is being exported.', span: 'export stuff' },
      { id: 'i2', severity: 'critical', category: 'Missing detail', description: 'File format, size limits, and delivery method are unspecified.' },
      { id: 'i3', severity: 'critical', category: 'Missing access control', description: 'No mention of which admin roles may trigger an export.' },
    ],
    improvedText:
      'Admins with the "Reporting" role shall be able to export order, customer, and inventory data as a CSV file, scoped by a date range up to 12 months, delivered as a downloadable link that expires after 24 hours.',
    rationale: [
      'Named the specific entities that can be exported instead of "stuff".',
      'Added format, scoping, and delivery constraints to make the feature buildable and testable.',
      'Introduced a role-based access rule, since bulk export of customer data needs one.',
    ],
  },
  r13: {
    requirementId: 'r13',
    qualityScore: 18,
    subScores: [
      { label: 'Clarity', value: 20, description: '"There might be" is speculative, not a requirement statement.' },
      { label: 'Completeness', value: 10, description: 'No limit value, and the requirement is explicitly marked TBD.' },
      { label: 'Testability', value: 15, description: 'Nothing to test against.' },
      { label: 'Consistency', value: 25, description: 'Cannot be evaluated for conflicts while unresolved.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Non-requirement language', description: 'Speculative phrasing ("might", "TBD") does not constitute a testable requirement.', span: 'might be a limit' },
      { id: 'i2', severity: 'critical', category: 'Undefined value', description: 'No numeric limit is proposed for the wishlist size.' },
    ],
    improvedText:
      'A user\u2019s wishlist shall hold a maximum of 200 items. Attempting to add an item beyond this limit shall be rejected with a message prompting the user to remove existing items first.',
    rationale: [
      'Converted a speculative note into a firm, testable limit (200 items, aligned with the mobile app\u2019s list-rendering ceiling).',
      'Defined the rejection behavior at the limit boundary.',
    ],
  },
  r15: {
    requirementId: 'r15',
    qualityScore: 31,
    subScores: [
      { label: 'Clarity', value: 30, description: '"Sensible way" defers the actual business rule entirely.' },
      { label: 'Completeness', value: 22, description: 'Stacking rule, priority order, and error messaging are all missing.' },
      { label: 'Testability', value: 25, description: 'No defined behavior to assert against.' },
      { label: 'Consistency', value: 50, description: 'No direct conflicts found, but underspecified relative to REQ-039 tax ordering.' },
    ],
    issues: [
      { id: 'i1', severity: 'critical', category: 'Deferred business rule', description: 'Does not state whether codes stack, replace, or are rejected.', span: 'sensible way' },
      { id: 'i2', severity: 'warning', category: 'Missing error handling', description: 'No message defined for a rejected second code.' },
    ],
    improvedText:
      'The checkout shall allow only one promo code to be applied per order. If a user attempts to apply a second code, the system shall reject it and display "Only one promo code can be used per order," while keeping the first code active.',
    rationale: [
      'Resolved the deferred rule with a single, unambiguous stacking policy (single-code only, per finance team guidance).',
      'Specified the exact error message and preserved-state behavior so it is directly testable.',
    ],
  },
}

export function getAnalysis(requirementId: string): AnalysisResult | undefined {
  return analysisByRequirement[requirementId]
}
