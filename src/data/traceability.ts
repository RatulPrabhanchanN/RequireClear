import type { TraceNode, TraceLink } from '../types'

export const traceNodes: TraceNode[] = [
  { id: 'r1', refId: 'REQ-014', kind: 'requirement', title: 'Order cancellation window', coverage: 'partial' },
  { id: 's1', refId: 'US-014', kind: 'story', title: 'Cancel a recent order', coverage: 'partial' },
  { id: 't1', refId: 'TC-014-A', kind: 'test', title: 'Cancel within window succeeds', coverage: 'covered' },

  { id: 'r2', refId: 'REQ-021', kind: 'requirement', title: 'Password complexity', coverage: 'covered' },
  { id: 's2', refId: 'US-021', kind: 'story', title: 'Create a secure password', coverage: 'covered' },
  { id: 't2', refId: 'TC-021-A', kind: 'test', title: 'Rejects short password', coverage: 'covered' },
  { id: 't3', refId: 'TC-021-B', kind: 'test', title: 'Live complexity checklist updates', coverage: 'covered' },

  { id: 'r4', refId: 'REQ-007', kind: 'requirement', title: 'Guest checkout eligibility', coverage: 'covered' },
  { id: 's3', refId: 'US-007', kind: 'story', title: 'Check out without an account', coverage: 'covered' },
  { id: 't4', refId: 'TC-007-A', kind: 'test', title: 'Guest completes purchase', coverage: 'covered' },

  { id: 'r6', refId: 'REQ-052', kind: 'requirement', title: '2FA enrollment', coverage: 'covered' },
  { id: 's4', refId: 'US-052', kind: 'story', title: 'Enroll in 2FA', coverage: 'covered' },
  { id: 's5', refId: 'US-053', kind: 'story', title: 'Re-verify after device removal', coverage: 'partial' },
  { id: 't5', refId: 'TC-052-A', kind: 'test', title: 'QR enrollment flow', coverage: 'covered' },

  { id: 'r3', refId: 'REQ-033', kind: 'requirement', title: 'Inventory sync latency', coverage: 'missing' },
  { id: 'r5', refId: 'REQ-045', kind: 'requirement', title: 'Refund processing time', coverage: 'missing' },
  { id: 'r7', refId: 'REQ-060', kind: 'requirement', title: 'Search result relevance', coverage: 'missing' },
  { id: 'r9', refId: 'REQ-071', kind: 'requirement', title: 'Admin bulk export', coverage: 'missing' },
  { id: 'r13', refId: 'REQ-096', kind: 'requirement', title: 'Wishlist item limit', coverage: 'missing' },

  { id: 'r10', refId: 'REQ-039', kind: 'requirement', title: 'Tax calculation by region', coverage: 'covered' },
  { id: 's7', refId: 'US-039', kind: 'story', title: 'See accurate tax at checkout', coverage: 'covered' },
  { id: 't6', refId: 'TC-039-A', kind: 'test', title: 'Tax matches jurisdiction rate', coverage: 'covered' },
]

export const traceLinks: TraceLink[] = [
  { fromId: 'r1', toId: 's1' },
  { fromId: 's1', toId: 't1' },

  { fromId: 'r2', toId: 's2' },
  { fromId: 's2', toId: 't2' },
  { fromId: 's2', toId: 't3' },

  { fromId: 'r4', toId: 's3' },
  { fromId: 's3', toId: 't4' },

  { fromId: 'r6', toId: 's4' },
  { fromId: 'r6', toId: 's5' },
  { fromId: 's4', toId: 't5' },

  { fromId: 'r10', toId: 's7' },
  { fromId: 's7', toId: 't6' },
]
