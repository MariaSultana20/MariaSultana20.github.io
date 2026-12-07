// Entry point of the project detail pages (/projects/<id>/). Every project page loads this
// same bundle; ProjectPage reads which project to show from the URL.
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '../../styles/fonts.css'
import '../../styles/theme.css'
import '../../styles/global.css'
import ProjectPage from './ProjectPage'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ProjectPage />
  </StrictMode>,
)
