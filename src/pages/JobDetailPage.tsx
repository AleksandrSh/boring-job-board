import { Link, useParams } from 'react-router-dom'
import { getJobById } from '../data/jobs'
import { RealityScore } from '../components/RealityScore'
import { DepthMeter } from '../components/DepthMeter'
import { AiHypeBadge } from '../components/AiHypeBadge'
import { CATEGORY_LABELS } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { jobDetail, jobMeta } from '../lib/marketingCopy'
import {
  CATEGORY_LABELS_MARKETING,
  marketingConstraints,
  marketingJobSummary,
  marketingJobTitle,
  marketingNonGoals,
  marketingTeamLocationLevel,
  marketingTooling,
} from '../lib/marketingInversion'

export function JobDetailPage() {
  const { jobId } = useParams()
  const job = jobId ? getJobById(jobId) : undefined
  const { coldReality, marketingMode } = useAppPreferences()

  if (!job) {
    return (
      <section className="panel">
        <h1>{pick(jobDetail.notFoundTitle, marketingMode)}</h1>
        <p className="muted">{pick(jobDetail.notFoundBody, marketingMode)}</p>
        <Link className="btn" to="/jobs">
          {pick(jobDetail.backToJobs, marketingMode)}
        </Link>
      </section>
    )
  }

  if (coldReality) {
    return (
      <article className="cold-doc">
        <h1>{job.title}</h1>
        <p>
          {CATEGORY_LABELS[job.category]} · {job.team} · {job.location} · {job.level}
        </p>
        <p>Last verified: {job.lastVerified}</p>
        <p>{job.summary}</p>
        <h2>Constraints</h2>
        <ul>
          {job.constraints.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h2>Non-goals</h2>
        <ul>
          {job.nonGoals.map((c) => (
            <li key={c}>{c}</li>
          ))}
        </ul>
        <h2>Tooling</h2>
        <p>{job.tooling.join(', ')}</p>
        <p>
          Apply: <a href={job.applyUrl}>{job.applyUrl}</a>
        </p>
        <p>
          <Link to="/jobs">Back</Link>
        </p>
      </article>
    )
  }

  const title = marketingMode ? marketingJobTitle(job) : job.title
  const categoryLabel = marketingMode ? CATEGORY_LABELS_MARKETING[job.category] : CATEGORY_LABELS[job.category]
  const meta = marketingMode ? marketingTeamLocationLevel(job) : null
  const summaryText = marketingMode ? marketingJobSummary(job) : job.summary
  const constraintLines = marketingMode ? marketingConstraints(job) : job.constraints
  const nonGoalLines = marketingMode ? marketingNonGoals(job) : job.nonGoals
  const toolingLines = marketingMode ? marketingTooling(job) : job.tooling

  return (
    <article className="job-detail">
      <div className="job-detail__head">
        <div>
          <p className="muted">
            <Link to="/jobs">{pick(jobDetail.breadcrumbJobs, marketingMode)}</Link> / {categoryLabel}
          </p>
          <h1>{title}</h1>
          <p className="muted">
            {meta
              ? `${meta.team} · ${meta.location} · ${meta.level}`
              : `${job.team} · ${job.location} · ${job.level}`}
          </p>
          <p className="muted">
            {pick(jobMeta.lastVerified, marketingMode)} {job.lastVerified}
          </p>
        </div>
        <img
          className="job-detail__mascot"
          src="/hero.png"
          width={96}
          height={96}
          alt=""
        />
      </div>

      <section className="panel">
        <h2>{pick(jobDetail.summary, marketingMode)}</h2>
        <p>{summaryText}</p>
        <AiHypeBadge job={job} />
      </section>

      <div className="two-col">
        <RealityScore job={job} />
        <DepthMeter job={job} />
      </div>

      <section className="panel">
        <h2>{pick(jobDetail.realConstraints, marketingMode)}</h2>
        <ul className="list">
          {constraintLines.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>{pick(jobDetail.nonGoals, marketingMode)}</h2>
        <ul className="list">
          {nonGoalLines.map((line, i) => (
            <li key={i}>{line}</li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>{pick(jobDetail.tooling, marketingMode)}</h2>
        <ul className="list">
          {toolingLines.map((line, i) => (
            <li key={i}>
              <code>{line}</code>
            </li>
          ))}
        </ul>
      </section>

      <section className="panel">
        <h2>{pick(jobDetail.apply, marketingMode)}</h2>
        <div className="job-card__actions">
          <a className="btn btn--primary" href={job.applyUrl} target="_blank" rel="noreferrer">
            {pick(jobDetail.applyBtn, marketingMode)}
          </a>
          <Link className="btn btn--ghost" to="/jobs">
            {pick(jobDetail.backList, marketingMode)}
          </Link>
        </div>
      </section>
    </article>
  )
}
