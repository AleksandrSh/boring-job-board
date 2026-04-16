import { createContext } from 'react'

export interface AppPreferencesValue {
  marketingMode: boolean
  setMarketingMode: (v: boolean) => void
  coldReality: boolean
  setColdReality: (v: boolean) => void
  toggleColdReality: () => void
}

export const AppPreferencesContext = createContext<AppPreferencesValue | null>(null)
