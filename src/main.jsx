import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { RouterProvider } from './router.jsx'
import { LangProvider } from './i18n/index.jsx'
import { isPrerenderedHere } from './prerendered.js'

const app = (
  <StrictMode>
    <RouterProvider>
      <LangProvider>
        <App />
      </LangProvider>
    </RouterProvider>
  </StrictMode>
)

// Built pages arrive with their HTML already inside #root (prerendered for search engines): attach to it.
// Render from scratch instead in development (#root is empty) or when the host answered with another
// page's HTML (e.g. a 404 served as the home page), so the content never mismatches.
const root = document.getElementById('root')
if (isPrerenderedHere()) hydrateRoot(root, app)
else createRoot(root).render(app)
