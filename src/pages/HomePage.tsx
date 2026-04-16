import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { countJobsInCategory, jobs } from '../data/jobs'
import { SignalDetector } from '../components/SignalDetector'
import type { JobCategory } from '../types/job'
import { CATEGORY_LABELS } from '../types/job'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { home, homeHeroCaptionsMarketing } from '../lib/marketingCopy'
import { CATEGORY_LABELS_MARKETING } from '../lib/marketingInversion'

const ORDER: JobCategory[] = ['software', 'physical-design', 'cad', 'hardware', 'ai-ml']

/** Rotating lines under the hero image — dog as hype judge, no “mascot” wording. */
const HERO_CAPTIONS = [
  'Hardware edition energy. The dog’s not buying the hype.',
  'Hardware edition energy. Hype doesn’t get past the dog.',
  'Hardware edition energy. One skeptical bulldog. Zero hype passes.',
  'Hardware edition energy. The bulldog judges hype so you don’t have to.',
  'Hardware edition energy. Our hype filter has four legs and a bench.',
  'Hardware edition energy. Official hype ruling: denied.',
  'Hardware edition energy. Good boy. Bad hype.',
  'Hardware edition energy. Silicon, blueprints, side-eye for buzzwords.',
  'Hardware edition energy. The bulldog judges hype.',
  'Bench, silicon, blueprints. The dog still thinks your deck is loud.',
  'Same dog. Same bar for hype.',
] as const

const CAPTION_INTERVAL_MS = 5000

function HeroFigure() {
  const { marketingMode } = useAppPreferences()
  const [index, setIndex] = useState(0)
  const captions = marketingMode ? homeHeroCaptionsMarketing : HERO_CAPTIONS

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const id = window.setInterval(() => {
      setIndex((i) => (i + 1) % captions.length)
    }, CAPTION_INTERVAL_MS)
    return () => window.clearInterval(id)
  }, [captions.length])

  const line = captions[index]

  return (
    <figure className="hero__figure">
      <img src="/hero.png" width={520} height={520} alt="Bulldog on a bench with silicon and blueprints" />
      <figcaption className="muted hero__figcaption" aria-live="off">
        <span key={`${marketingMode}-${index}`} className="hero__caption-line">
          {line}
        </span>
      </figcaption>
    </figure>
  )
}

export function HomePage() {
  const { coldReality, marketingMode } = useAppPreferences()

  if (coldReality) {
    return (
      <article className="cold-doc">
        <h1>Boring Job Board</h1>
        <p>A job board without hype. Just real engineering work.</p>
        <p>Open roles: {jobs.length}</p>
        <h2>Categories</h2>
        <ul>
          {ORDER.map((cat) => (
            <li key={cat}>
              <Link to={`/category/${cat}`}>{CATEGORY_LABELS[cat]}</Link> — {countJobsInCategory(cat)} jobs
            </li>
          ))}
        </ul>
        <h2>Jobs</h2>
        <ul>
          {jobs.map((j) => (
            <li key={j.id}>
              <Link to={`/jobs/${j.id}`}>{j.title}</Link>
            </li>
          ))}
        </ul>
      </article>
    )
  }

  return (
    <>
      <section className="hero">
        <div className="hero__grid">
          <div>
            <p className="eyebrow">{pick(home.eyebrow, marketingMode)}</p>
            <h1>{pick(home.h1a, marketingMode)}</h1>
            <h1>{pick(home.h1b, marketingMode)}</h1>
            <h1>{pick(home.h1c, marketingMode)}</h1>
            <p className="hero__lead">{pick(home.lead, marketingMode)}</p>
            <div className="hero__cta">
              <Link className="btn btn--primary" to="/jobs">
                {pick(home.ctaPrimary, marketingMode)}
              </Link>
              <a className="btn btn--ghost" href="#dont-apply">
                {pick(home.ctaGhost, marketingMode)}
              </a>
            </div>
            <p className="muted hero__secondary">{pick(home.secondary, marketingMode)}</p>
          </div>
          <HeroFigure key={marketingMode ? 'marketing' : 'plain'} />
        </div>
      </section>

      <section className="panel">
        <h2>{pick(home.categoriesTitle, marketingMode)}</h2>
        <p className="muted">{pick(home.categoriesLead, marketingMode)}</p>
        <div className="category-grid">
          {ORDER.map((cat) => (
            <Link key={cat} className="category-tile" to={`/category/${cat}`}>
              <div className="category-tile__title">
                {marketingMode ? CATEGORY_LABELS_MARKETING[cat] : CATEGORY_LABELS[cat]}
              </div>
              <div className="muted">
                {pick(home.categoryCount, marketingMode)} {countJobsInCategory(cat)}
              </div>
            </Link>
          ))}
        </div>
      </section>

      <SignalDetector />

      <section className="panel" id="dont-apply">
        <h2>{pick(home.dontTitle, marketingMode)}</h2>
        <p className="muted">{pick(home.dontLead, marketingMode)}</p>
        <ul className="list">
          {home.dontItems.map((pair, i) => (
            <li key={i}>{pick(pair, marketingMode)}</li>
          ))}
        </ul>
        <p className="muted">{pick(home.dontFooter, marketingMode)}</p>
      </section>
    </>
  )
}
