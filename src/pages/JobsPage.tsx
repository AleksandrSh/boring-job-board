import { Link } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { jobs } from '../data/jobs'
import { JobCard } from '../components/JobCard'
import { NoBsFilters } from '../components/NoBsFilters'
import type { NoBsTag } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { jobsPage } from '../lib/marketingCopy'

export function JobsPage() {
  const { coldReality, marketingMode } = useAppPreferences()
  const [tags, setTags] = useState<NoBsTag[]>([])

  const filtered = useMemo(() => {
    if (tags.length === 0) return jobs
    return jobs.filter((j) => tags.every((t) => j.noBsTags.includes(t)))
  }, [tags])

  if (coldReality) {
    return (
      <article className="cold-doc">
        <h1>Jobs</h1>
        {filtered.length === 0 ? (
          <p>No jobs match. Good sign?</p>
        ) : (
          <ul>
            {filtered.map((j) => (
              <li key={j.id}>
                <Link to={`/jobs/${j.id}`}>{j.title}</Link> — {j.team}
              </li>
            ))}
          </ul>
        )}
      </article>
    )
  }

  return (
    <section className="stack">
      <header className="page-head">
        <h1>{pick(jobsPage.title, marketingMode)}</h1>
        <p className="muted">{pick(jobsPage.subtitle, marketingMode)}</p>
      </header>
      <NoBsFilters selected={tags} onChange={setTags} />
      {filtered.length === 0 ? (
        <p className="panel muted">{pick(jobsPage.empty, marketingMode)}</p>
      ) : (
        <div className="job-list">
          {filtered.map((j) => (
            <JobCard key={j.id} job={j} />
          ))}
        </div>
      )}
    </section>
  )
}
