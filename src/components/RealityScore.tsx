import type { Job } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { realityScore } from '../lib/marketingCopy'

function band(label: string, lo: number, hi: number, suffix: string) {
  return (
    <div className="reality-row">
      <span>{label}</span>
      <span className="reality-row__val">
        {lo}–{hi}
        {suffix}
      </span>
    </div>
  )
}

export function RealityScore({ job }: { job: Job }) {
  const { reality } = job
  const { marketingMode: m } = useAppPreferences()
  return (
    <section className="subpanel" aria-label={pick(realityScore.title, m)}>
      <h3>{pick(realityScore.title, m)}</h3>
      <p className="muted">{pick(realityScore.lead, m)}</p>
      {band(pick(realityScore.coding, m), reality.coding[0], reality.coding[1], '%')}
      {band(pick(realityScore.meetings, m), reality.meetings[0], reality.meetings[1], '%')}
      {band(pick(realityScore.legacy, m), reality.legacy[0], reality.legacy[1], '%')}
      {band(pick(realityScore.greenfield, m), reality.greenfield[0], reality.greenfield[1], '%')}
      {band(pick(realityScore.ownership, m), reality.ownership[0], reality.ownership[1], '%')}
    </section>
  )
}
