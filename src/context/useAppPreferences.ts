import { useContext } from 'react'
import { AppPreferencesContext } from './preferencesContext'

export function useAppPreferences() {
  const ctx = useContext(AppPreferencesContext)
  if (!ctx) {
    throw new Error('useAppPreferences must be used within AppPreferencesProvider')
  }
  return ctx
}
