// Entry point of the CV page (cv/index.html), the same job as src/main.jsx for the home page.
// It's a separate bundle, so this page doesn't download the home page's code (or three.js).
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/fonts.css'
import '../../styles/theme.css'
import '../../styles/global.css'
import CvPage from './CvPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CvPage />
  </StrictMode>,
)
