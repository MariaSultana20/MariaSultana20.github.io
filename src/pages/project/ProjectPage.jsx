import { HiArrowLeft, HiArrowRight, HiExternalLink } from 'react-icons/hi'
import PageHeader from '../../components/PageHeader/PageHeader'
import Footer from '../../components/Contact/Footer'
import ProjectImage from '../../components/Projects/ProjectImage'
import { projectLink } from '../../components/Projects/projectLink'
import { projects } from '../../data/projects'
import { projectDetails } from '../../data/projectDetails'
import { projectPage } from '../../data/links'
import '../../components/Projects/Projects.css'
import './ProjectPage.css'

// "/projects/keepfresh/" → "keepfresh". Read once when the page loads: like reading a
// deep link's path, since each project is its own page rather than an in-app route.
const projectId = window.location.pathname.split('/').filter(Boolean)[1]

export default function ProjectPage() {
  const index = projects.findIndex((project) => project.id === projectId)
  const project = projects[index]

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <PageHeader backHref="/#projects" backLabel="All projects" />
      <main id="main" tabIndex={-1} className="project-page">
        {project ? (
          <ProjectDetails
            project={project}
            details={projectDetails[project.id] ?? {}}
            // The previous and next project, wrapping around at the ends (like a carousel).
            previous={projects[(index - 1 + projects.length) % projects.length]}
            next={projects[(index + 1) % projects.length]}
          />
        ) : (
          <div className="project-page__missing">
            <h1>Project not found</h1>
            <p>
              <a href="/#projects">See all projects</a>
            </p>
          </div>
        )}
      </main>
      <Footer />
    </>
  )
}

function ProjectDetails({ project, details, previous, next }) {
  const { href, label, Icon } = projectLink(project)

  return (
    <article>
      <header className="project-hero">
        <div className="project-hero__text">
          <p className="project-hero__badge">{project.category}</p>
          <h1 className="project-hero__title">{project.title}</h1>
          <p className="project-date">
            <time>{project.date}</time>
          </p>
          {details.context && <p className="project-hero__context">{details.context}</p>}
          <p className="project-hero__description">{project.description}</p>

          <ul className="tag-list" aria-label="Technologies">
            {project.tech.map((name) => (
              <li key={name} className="tag">
                {name}
              </li>
            ))}
          </ul>

          <div className="project-hero__actions">
            <a className="button button--primary" href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden="true" /> View on {label}
            </a>
            {details.links?.map((link) => (
              <a key={link.href} className="button" href={link.href} target="_blank" rel="noopener noreferrer">
                {link.label} <HiExternalLink aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* The largest thing on screen, so load it straight away (not lazily). */}
        <ProjectImage project={project} loading="eager" />
      </header>

      <div className="project-body">
        <section className="project-block">
          <h2 className="project-block__title">Overview</h2>
          {details.overview?.map((paragraph) => (
            <p key={paragraph} className="project-block__text">
              {paragraph}
            </p>
          ))}
        </section>

        {details.sections?.map((section) => (
          <section key={section.title} className="project-block">
            <h2 className="project-block__title">{section.title}</h2>
            <ul className="project-block__list">
              {section.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
        ))}

        {details.stack && (
          <section className="project-block">
            <h2 className="project-block__title">Tech stack</h2>
            {/* <dl> is a "description list": term/value pairs, like a two-column settings table. */}
            <dl className="project-stack">
              {details.stack.map((row) => (
                <div key={row.label} className="project-stack__row">
                  <dt>{row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
      </div>

      <nav className="project-pager" aria-label="More projects">
        <a href={projectPage(previous.id)} className="project-pager__link">
          <span className="project-pager__hint">
            <HiArrowLeft aria-hidden="true" /> Previous
          </span>
          {previous.title}
        </a>
        <a href={projectPage(next.id)} className="project-pager__link project-pager__link--next">
          <span className="project-pager__hint">
            Next <HiArrowRight aria-hidden="true" />
          </span>
          {next.title}
        </a>
      </nav>
    </article>
  )
}
