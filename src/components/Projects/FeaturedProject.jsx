import { motion } from 'framer-motion'
import ProjectImage from './ProjectImage'
import { projectLink } from './projectLink'
import { reveal } from '../../lib/motion'
import { projectPage } from '../../data/links'

/** The wide card for the `featured: true` project. It always sits above the filter tabs. */
export default function FeaturedProject({ project }) {
  const { href, label, Icon } = projectLink(project)

  return (
    <motion.article className="featured-project" {...reveal}>
      <ProjectImage project={project} />

      <div className="featured-project__body">
        <p className="featured-project__badge">Featured · {project.category}</p>
        <h3 className="featured-project__title">{project.title}</h3>
        <p className="project-date">
          <time>{project.date}</time>
        </p>

        <ul className="featured-project__highlights">
          {project.highlights.map((highlight) => (
            <li key={highlight}>{highlight}</li>
          ))}
        </ul>

        <ul className="tag-list" aria-label="Technologies">
          {project.tech.map((name) => (
            <li key={name} className="tag">
              {name}
            </li>
          ))}
        </ul>

        <div className="featured-project__actions">
          <a className="button button--primary featured-project__button" href={projectPage(project.id)}>
            View details
          </a>
          <a className="button featured-project__button" href={href} target="_blank" rel="noopener noreferrer">
            <Icon aria-hidden="true" /> View on {label}
          </a>
        </div>
      </div>
    </motion.article>
  )
}
