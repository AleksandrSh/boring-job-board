import { useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import { useAppPreferences } from '../context/useAppPreferences'
import { pick } from '../lib/marketing'
import { footer } from '../lib/marketingCopy'
import { Header } from './Header'
import { MarketingStrip } from './MarketingStrip'

export function Layout() {
  const { coldReality, setColdReality, marketingMode, toggleColdReality } = useAppPreferences()
  const m = marketingMode

  useEffect(() => {
    document.documentElement.classList.toggle('cold-reality', coldReality)
    return () => document.documentElement.classList.remove('cold-reality')
  }, [coldReality])

  useEffect(() => {
    document.documentElement.classList.toggle('marketing-mode', marketingMode)
    return () => document.documentElement.classList.remove('marketing-mode')
  }, [marketingMode])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey && e.shiftKey && (e.key === 'c' || e.key === 'C')) {
        e.preventDefault()
        toggleColdReality()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [toggleColdReality])

  if (coldReality) {
    return (
      <div className="cold-shell">
        <header className="cold-top">
          <div>
            <strong>Boring Job Board</strong> — Cold Reality Mode (plain text)
          </div>
          <button type="button" onClick={() => setColdReality(false)}>
            Exit Cold Reality Mode
          </button>
        </header>
        <Outlet />
      </div>
    )
  }

  return (
    <div className="layout">
      <MarketingStrip />
      <Header />
      <main className="layout__main">
        <Outlet />
      </main>
      <footer className="site-footer">
        <p>{pick(footer.line1, m)}</p>
        <p className="muted">{pick(footer.line2, m)}</p>
      </footer>
    </div>
  )
}
