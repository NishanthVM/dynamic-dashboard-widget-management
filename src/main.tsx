import '@fontsource/poppins/400.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/600.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import App from './App'
import './index.css'
import { STORAGE_KEY, useDashboardStore } from './store/dashboardStore'

// Without this, a second open tab would overwrite this tab's changes with its stale copy.
window.addEventListener('storage', (event) => {
  if (event.key === STORAGE_KEY) void useDashboardStore.persist.rehydrate()
})

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>,
)
