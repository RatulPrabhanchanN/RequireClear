import { AlertOctagon, AlertTriangle, Info } from 'lucide-react'
import type { DetectedIssue } from '../../types'
import { SeverityBadge } from '../ui/Badge'

const icons = {
  critical: AlertOctagon,
  warning: AlertTriangle,
  minor: Info,
}
const iconTone = {
  critical: 'text-bad',
  warning: 'text-warn',
  minor: 'text-ink4',
}

export function IssuesList({ issues }: { issues: DetectedIssue[] }) {
  return (
    <ul className="divide-y divide-line">
      {issues.map((issue) => {
        const Icon = icons[issue.severity]
        return (
          <li key={issue.id} className="flex gap-3 px-5 py-3.5">
            <Icon className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${iconTone[issue.severity]}`} />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-[13px] font-medium text-ink">{issue.category}</span>
                <SeverityBadge severity={issue.severity} />
              </div>
              <p className="mt-1 text-xs leading-relaxed text-ink3">{issue.description}</p>
              {issue.span && (
                <p className="mt-1.5 font-mono text-2xs text-ink4">
                  flagged span — <span className="text-bad">“{issue.span}”</span>
                </p>
              )}
            </div>
          </li>
        )
      })}
    </ul>
  )
}
