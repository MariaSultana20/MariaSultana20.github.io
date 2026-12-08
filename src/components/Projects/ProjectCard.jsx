import { HiArrowUpRight } from 'react-icons/hi2'
import ProjectImage from './ProjectImage'
import { projectLink } from './projectLink'
import { projectPage } from '../../data/links'

/** One card in the projects grid. */
export default function ProjectCard({ project }) {
  const { href, label, Icon } = projectLink(project)

  return (
    <article className="project-card">
      <ProjectImage project={project} />

      <div className="project-card__body">
        <h3 className="project-card__title">{project.title}</h3>
        <p className="project-date">
          <time>{project.date}</time>
        </p>
        <p className="project-card__description">{project.description}</p>

        <ul className="tag-list" aria-label="Technologies">
          {project.tech.map((name) => (
            <li key={name} className="tag">
              {name}
            </li>
          ))}
        </ul>

        {/* aria-labels name the project, so screen readers don't hear several identical "Details" or "GitHub" links. */}
        <div className="project-card__links">
          <a
            className="project-card__link project-card__link--primary"
            href={projectPage(project.id)}
            aria-label={`${project.title} details`}
          >
            Details <HiArrowUpRight aria-hidden="true" />
          </a>
          <a
            className="project-card__link"
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.title} on ${label}`}
          >
            <Icon aria-hidden="true" /> {label}
          </a>
        </div>
      </div>
    </article>
  )
}
