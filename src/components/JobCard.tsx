import { Link } from 'react-router-dom'
import type { Job } from '../types/job'
import { CATEGORY_LABELS } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { jobCard, jobDetail, jobMeta } from '../lib/marketingCopy'
import {
  CATEGORY_LABELS_MARKETING,
  marketingJobSummary,
  marketingJobTitle,
  marketingTeamLocationLevel,
} from '../lib/marketingInversion'
import { AiHypeBadge } from './AiHypeBadge'

export function JobCard({ job }: { job: Job }) {
  const { marketingMode: m } = useAppPreferences()
  const title = m ? marketingJobTitle(job) : job.title
  const categoryLabel = m ? CATEGORY_LABELS_MARKETING[job.category] : CATEGORY_LABELS[job.category]
  const meta = m ? marketingTeamLocationLevel(job) : null
  const summaryText = m ? marketingJobSummary(job) : job.summary

  return (
    <article className="job-card">
      <div className="job-card__top">
        <div>
          <h3>
            <Link to={`/jobs/${job.id}`}>{title}</Link>
          </h3>
          <p className="muted">
            {meta
              ? `${categoryLabel} · ${meta.team} · ${meta.location}`
              : `${categoryLabel} · ${job.team} · ${job.location}`}
          </p>
        </div>
        <img
          className="job-card__mascot"
          src="/hero.png"
          width={56}
          height={56}
          alt=""
          loading="lazy"
        />
      </div>
      <p>{summaryText}</p>
      <AiHypeBadge job={job} />
      <p className="muted">
        {pick(jobMeta.lastVerified, m)} {job.lastVerified}
      </p>
      <div className="job-card__actions">
        <Link className="btn btn--primary" to={`/jobs/${job.id}`}>
          {pick(jobCard.details, m)}
        </Link>
        <a className="btn" href={job.applyUrl} target="_blank" rel="noreferrer">
          {pick(jobDetail.applyBtn, m)}
        </a>
      </div>
    </article>
  )
}
