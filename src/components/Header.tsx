import { NavLink } from 'react-router-dom'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { header, nav } from '../lib/marketingCopy'
import { HEADER_CATEGORY_NAV } from '../lib/marketingInversion'

const navCls = ({ isActive }: { isActive: boolean }) => (isActive ? 'active' : undefined)

export function Header() {
  const { marketingMode, setMarketingMode, toggleColdReality } = useAppPreferences()
  const m = marketingMode

  return (
    <header className="site-header">
      <div className="site-header__row">
        <NavLink
          to="/"
          end
          className={({ isActive }) => ['site-logo', isActive ? 'active' : ''].filter(Boolean).join(' ')}
        >
          {pick(header.logo, m)}
        </NavLink>
        <div className="site-header__controls">
          <label className="toggle">
            <input
              type="checkbox"
              checked={marketingMode}
              onChange={(e) => setMarketingMode(e.target.checked)}
            />
            <span>{pick(header.marketingToggle, m)}</span>
          </label>
          <button type="button" className="btn btn--ghost" onClick={toggleColdReality}>
            {pick(header.coldReality, m)}
          </button>
        </div>
      </div>
      <p className="site-tagline">{pick(header.tagline, m)}</p>
      <nav className="site-nav" aria-label="Primary">
        <NavLink to="/jobs" className={navCls}>
          {pick(nav.viewJobs, m)}
        </NavLink>
        <a href="/#dont-apply">{pick(nav.dontApplyNav, m)}</a>
        {HEADER_CATEGORY_NAV.map(({ to, plain, marketing }) => (
          <NavLink key={to} to={to} className={navCls}>
            {pick({ plain, marketing }, m)}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
