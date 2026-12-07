import { HiArrowLeft } from 'react-icons/hi'
import './PageHeader.css'

/**
 * The top bar of the extra pages (CV, project details). These are separate HTML pages,
 * so there are no sections to scroll to: just the logo, a back link, and `children`
 * on the right for page actions (like a navigation bar's trailing bar button items).
 */
export default function PageHeader({ backHref = '/', backLabel = 'Back to portfolio', children }) {
  return (
    <header className="page-header">
      <nav className="page-header__inner" aria-label="Page">
        <div className="page-header__leading">
          <a href="/" className="page-header__logo" aria-label="MS, Maria Sultana, home page">
            MS
          </a>
          <a href={backHref} className="page-header__back">
            <HiArrowLeft aria-hidden="true" />
            <span className="page-header__back-text">{backLabel}</span>
          </a>
        </div>
        {children && <div className="page-header__actions">{children}</div>}
      </nav>
    </header>
  )
}
