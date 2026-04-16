import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { AppPreferencesContext } from './preferencesContext'

const MARKETING_KEY = 'bjb_marketing_mode'
const COLD_KEY = 'bjb_cold_reality'

function readBool(key: string, defaultValue: boolean): boolean {
  if (typeof window === 'undefined') return defaultValue
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return defaultValue
    return raw === '1' || raw === 'true'
  } catch {
    return defaultValue
  }
}

export function AppPreferencesProvider({ children }: { children: ReactNode }) {
  const [marketingMode, setMarketingModeState] = useState(() => readBool(MARKETING_KEY, false))
  const [coldReality, setColdRealityState] = useState(() => readBool(COLD_KEY, false))

  const setMarketingMode = useCallback((v: boolean) => {
    setMarketingModeState(v)
    try {
      localStorage.setItem(MARKETING_KEY, v ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [])

  const setColdReality = useCallback((v: boolean) => {
    setColdRealityState(v)
    try {
      localStorage.setItem(COLD_KEY, v ? '1' : '0')
    } catch {
      /* ignore */
    }
  }, [])

  const toggleColdReality = useCallback(() => {
    setColdRealityState((c) => {
      const next = !c
      try {
        localStorage.setItem(COLD_KEY, next ? '1' : '0')
      } catch {
        /* ignore */
      }
      return next
    })
  }, [])

  const value = useMemo(
    () => ({
      marketingMode,
      setMarketingMode,
      coldReality,
      setColdReality,
      toggleColdReality,
    }),
    [marketingMode, setMarketingMode, coldReality, setColdReality, toggleColdReality],
  )

  return (
    <AppPreferencesContext.Provider value={value}>{children}</AppPreferencesContext.Provider>
  )
}
