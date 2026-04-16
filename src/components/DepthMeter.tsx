import type { Job } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { depthMeter } from '../lib/marketingCopy'
import { marketingDepthEvidence } from '../lib/marketingInversion'

export function DepthMeter({ job }: { job: Job }) {
  const level = job.depthLevel
  const { marketingMode: m } = useAppPreferences()
  const displayLevel = m ? 6 - level : level
  return (
    <section className="subpanel" aria-label={pick(depthMeter.title, m)}>
      <h3>{pick(depthMeter.title, m)}</h3>
      <p className="muted">{pick(depthMeter.lead, m)}</p>
      <div className="depth-track" aria-hidden="true">
        {Array.from({ length: 5 }, (_, i) => (
          <span key={i} className={i < displayLevel ? 'depth-cell depth-cell--on' : 'depth-cell'} />
        ))}
      </div>
      <p className="depth-level">
        {pick(depthMeter.level, m)} {displayLevel} / 5
      </p>
      <p>{m ? marketingDepthEvidence(job) : job.depthEvidence}</p>
    </section>
  )
}
