import { useAppPreferences } from '../context/useAppPreferences'

export function MarketingStrip() {
  const { marketingMode } = useAppPreferences()
  if (!marketingMode) return null
  return (
    <div className="marketing-strip" role="status" aria-live="polite">
      <span className="marketing-strip__tag">SATIRE</span>
      <span>
        Marketing Mode is <strong>ON</strong>. Many lines are inverted satire (filters still use the same
        tags; job text is replaced with opposite-flavor copy). Official apply links and canonical job ids
        are unchanged.
      </span>
    </div>
  )
}
