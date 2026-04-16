import { Link, useParams } from 'react-router-dom'
import type { JobCategory } from '../types/job'
import { CATEGORY_LABELS } from '../types/job'
import { countJobsInCategory, jobsInCategory } from '../data/jobs'
import { JobCard } from '../components/JobCard'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { categoryPage } from '../lib/marketingCopy'
import { CATEGORY_LABELS_MARKETING } from '../lib/marketingInversion'

const SLUGS = new Set<string>([
  'software',
  'physical-design',
  'cad',
  'hardware',
  'ai-ml',
])

export function CategoryPage() {
  const { slug } = useParams()
  const { coldReality, marketingMode } = useAppPreferences()

  if (!slug || !SLUGS.has(slug)) {
    return (
      <section className="panel">
        <h1>Unknown category</h1>
        <Link className="btn" to="/">
          Home
        </Link>
      </section>
    )
  }

  const category = slug as JobCategory
  const list = jobsInCategory(category)
  const count = countJobsInCategory(category)

  if (coldReality) {
    return (
      <article className="cold-doc">
        <h1>{CATEGORY_LABELS[category]}</h1>
        <p>Jobs in this category: {count}</p>
        <ul>
          {list.map((j) => (
            <li key={j.id}>
              <Link to={`/jobs/${j.id}`}>{j.title}</Link>
            </li>
          ))}
        </ul>
        <p>
          <Link to="/">Home</Link>
        </p>
      </article>
    )
  }

  return (
    <section className="stack">
      <header className="page-head">
        <p className="muted">
          <Link to="/">{pick(categoryPage.breadcrumbHome, marketingMode)}</Link> /{' '}
          {pick(categoryPage.breadcrumbRest, marketingMode)}
        </p>
        <h1>
          {marketingMode ? CATEGORY_LABELS_MARKETING[category] : CATEGORY_LABELS[category]}
        </h1>
        <p className="muted">
          {pick(categoryPage.count, marketingMode)} {count}
        </p>
      </header>
      <div className="job-list">
        {list.map((j) => (
          <JobCard key={j.id} job={j} />
        ))}
      </div>
    </section>
  )
}
