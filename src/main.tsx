import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { Analytics } from '@vercel/analytics/react'
import './index.css'
import App from './App.tsx'
import { AppPreferencesProvider } from './context/AppPreferencesProvider.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <AppPreferencesProvider>
        <App />
        <Analytics />
      </AppPreferencesProvider>
    </BrowserRouter>
  </StrictMode>,
)
