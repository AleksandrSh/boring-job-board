import type { Job } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { realityScore } from '../lib/marketingCopy'

type AxisKey = keyof Job['reality']

function axesFor(job: Job): { key: AxisKey; label: string }[] {
  if (job.category === 'physical-design') {
    return [
      { key: 'coding', label: 'Hands-on PD work' },
      { key: 'meetings', label: 'Coordination / dependencies' },
      { key: 'legacy', label: 'Existing flows / constraints' },
      { key: 'greenfield', label: 'New blocks / designs' },
      { key: 'ownership', label: 'Ownership' },
    ]
  }
  if (job.category === 'cad') {
    return [
      { key: 'coding', label: 'Tooling / automation' },
      { key: 'meetings', label: 'Coordination / support' },
      { key: 'legacy', label: 'Existing tooling' },
      { key: 'greenfield', label: 'New flows / improvements' },
      { key: 'ownership', label: 'Ownership / influence' },
    ]
  }
  // Default: software (and anything else)
  return [
    { key: 'coding', label: 'Coding' },
    { key: 'meetings', label: 'Meetings / coordination' },
    { key: 'legacy', label: 'Legacy code' },
    { key: 'greenfield', label: 'New systems' },
    { key: 'ownership', label: 'Ownership' },
  ]
}

function pctMidpoint([lo, hi]: [number, number]): number {
  return Math.round((lo + hi) / 2)
}

export function RealityScore({ job }: { job: Job }) {
  const { reality } = job
  const { marketingMode: m } = useAppPreferences()
  const axes = axesFor(job)
  return (
    <section className="subpanel" aria-label={pick(realityScore.title, m)}>
      <h3>{pick(realityScore.title, m)}</h3>
      <p className="muted reality-disclaimer">
        <strong>Accuracy disclaimer:</strong>
        <br />
        Not measured. Not calibrated.
        <br />
        Still more useful than most job descriptions.
      </p>

      <div className="reality-bars" aria-label="Breakdown">
        {axes.map((axis) => {
          const range = reality[axis.key]
          const mid = pctMidpoint(range)
          const width = `${Math.max(0, Math.min(100, mid))}%`
          return (
            <div key={axis.key} className="reality-bar-row" title={`${range[0]}–${range[1]}%`}>
              <div className="reality-bar-label">{axis.label}</div>
              <div className="reality-bar-track" aria-hidden="true">
                <div className="reality-bar-fill" style={{ width }} />
              </div>
              <div className="reality-bar-val">{mid}%</div>
            </div>
          )
        })}
      </div>

      <p className="muted reality-footnote">
        Axes adjusted per role.
        <br />
        Reality is not standardized.
      </p>
    </section>
  )
}
