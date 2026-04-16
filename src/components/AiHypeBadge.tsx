import type { Job } from '../types/job'
import { resolveAiBadge } from '../lib/aiBadge'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { aiHype } from '../lib/marketingCopy'
import { marketingAiPresentation } from '../lib/marketingInversion'

export function AiHypeBadge({ job }: { job: Job }) {
  const { marketingMode: m } = useAppPreferences()
  const real = resolveAiBadge(job)
  const mp = marketingAiPresentation(job)
  const badge = m ? mp.visualBadge : real.badge
  const note = m ? mp.note : real.note
  const icon = badge === 'clean' ? 'OK' : badge === 'suspicious' ? '!!' : 'OK+'
  return (
    <div className={`ai-badge ai-badge--${badge}`} role="status">
      <span className="ai-badge__icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <strong>{pick(aiHype.label, m)}</strong>
        <div className="muted">{note}</div>
      </div>
    </div>
  )
}
