import type { SubScore } from '../../types'
import { ScoreNumeral, ScoreBar, scoreTone } from '../ui/Score'

const toneLabel: Record<string, string> = {
  good: 'Meets bar',
  warn: 'Needs work',
  bad: 'Below bar',
}
const toneCls: Record<string, string> = {
  good: 'text-good bg-good/10 border-good/30',
  warn: 'text-warn bg-warn/10 border-warn/30',
  bad: 'text-bad bg-bad/10 border-bad/30',
}

export function ScorePanel({ score, subScores }: { score: number; subScores: SubScore[] }) {
  const tone = scoreTone(score)
  return (
    <div className="px-5 py-5">
      <div className="flex items-end justify-between">
        <div>
          <p className="text-xs font-medium text-ink3">Quality score</p>
          <ScoreNumeral score={score} size="lg" />
        </div>
        <span className={`rounded-sm border px-2 py-1 text-2xs font-medium ${toneCls[tone]}`}>{toneLabel[tone]}</span>
      </div>

      <div className="mt-6 space-y-4">
        {subScores.map((s) => (
          <ScoreBar key={s.label} label={s.label} value={s.value} description={s.description} />
        ))}
      </div>
    </div>
  )
}
