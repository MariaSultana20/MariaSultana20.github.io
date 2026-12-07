import { Fragment } from 'react'
import { FaAt, FaGithub, FaGlobe, FaLinkedin, FaMapMarkerAlt, FaMobileAlt } from 'react-icons/fa'
import { HiDownload } from 'react-icons/hi'
import PageHeader from '../../components/PageHeader/PageHeader'
import Footer from '../../components/Contact/Footer'
import { resume } from '../../data/links'
import {
  certifications,
  cvAchievements,
  cvProjects,
  cvPublications,
  cvSkills,
  education,
  experience,
  header,
  problemSolving,
  programmingContests,
  summary,
} from '../../data/cv'
import './CvPage.css'

// Contact-row icon keys (from cv.js) → icon components, matching the CV's FontAwesome icons.
const ICONS = {
  phone: FaMobileAlt,
  email: FaAt,
  location: FaMapMarkerAlt,
  linkedin: FaLinkedin,
  github: FaGithub,
  website: FaGlobe,
}

/**
 * Renders cv.js "rich text": a string, an array of parts, or { b }, { i }, { link, text }.
 * It calls itself for nested parts (recursion), the way a SwiftUI view can contain itself
 * for a tree of data. The content never changes order, so the array index is a fine key.
 */
function RichText({ parts }) {
  if (parts == null) return null
  // LaTeX typesets ' as a curly apostrophe (’), so do the same.
  if (typeof parts === 'string') return parts.replaceAll("'", '’')
  if (Array.isArray(parts)) {
    return parts.map((part, index) => <RichText key={index} parts={part} />)
  }
  if (parts.link) {
    return (
      <a className="cv-link" href={parts.link} target="_blank" rel="noopener noreferrer">
        {parts.text}
      </a>
    )
  }
  if (parts.b) return <strong><RichText parts={parts.b} /></strong>
  if (parts.i) return <em><RichText parts={parts.i} /></em>
  return null
}

/** A CV section: small-caps title with a rule under it (the template's \section). */
function CvSection({ title, children }) {
  return (
    <section className="cv-section">
      <h2 className="cv-section__title">{title}</h2>
      {children}
    </section>
  )
}

/** Bulleted list (the template's \resumeItemListStart … \resumeItemListEnd). */
function Bullets({ items }) {
  return (
    <ul className="cv-bullets">
      {items.map((item, index) => (
        <li key={index}>
          <RichText parts={item} />
        </li>
      ))}
    </ul>
  )
}

/**
 * Two-row heading (the template's \resumeSubheading):
 *   **Organisation**                    Location
 *   *Role*                              *Dates*
 */
function SubHeading({ org, location, role, dates }) {
  return (
    <div className="cv-heading">
      <div className="cv-row">
        <strong>{org}</strong>
        <span>{location}</span>
      </div>
      <div className="cv-row cv-row--small">
        <em><RichText parts={role} /></em>
        <em><RichText parts={dates} /></em>
      </div>
    </div>
  )
}

/** Bulleted one-liners with an optional right-hand `aside` and a second line `sub`. */
function AsideList({ items }) {
  return (
    <ul className="cv-bullets">
      {items.map((item, index) => (
        <li key={index}>
          <div className="cv-row">
            <span><RichText parts={item.content} /></span>
            {item.aside && <span className="cv-row__aside"><RichText parts={item.aside} /></span>}
          </div>
          {item.sub && <div><RichText parts={item.sub} /></div>}
        </li>
      ))}
    </ul>
  )
}

export default function CvPage() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <PageHeader>
        {/* `download` saves the file instead of opening it in the browser. */}
        <a href={resume} className="button button--primary" download>
          <HiDownload aria-hidden="true" /> Download PDF
        </a>
      </PageHeader>

      <main id="main" tabIndex={-1} className="cv-page">
        {/* The "paper": a white US-Letter-width sheet, like the PDF. */}
        <article className="cv-paper">
          <header className="cv-header">
            <h1 className="cv-header__name">{header.name}</h1>
            <p className="cv-header__headline">
              {header.headline.map((part, index) => (
                <Fragment key={part}>
                  {index > 0 && <span className="cv-sep"> | </span>}
                  {part}
                </Fragment>
              ))}
            </p>
            {header.contactRows.map((row, rowIndex) => (
              <p key={rowIndex} className="cv-header__contacts">
                {row.map((item, index) => {
                  const Icon = ICONS[item.icon]
                  return (
                    // The separator sits inside the no-wrap span, so a line never starts with "|".
                    <Fragment key={item.text}>
                      {index > 0 && ' '}
                      <span className="cv-contact">
                        {index > 0 && <span className="cv-sep">| </span>}
                        <Icon aria-hidden="true" />
                        {item.href ? (
                          <a href={item.href} target={item.href.startsWith('http') ? '_blank' : undefined} rel="noopener noreferrer">
                            {item.text}
                          </a>
                        ) : (
                          item.text
                        )}
                      </span>
                    </Fragment>
                  )
                })}
              </p>
            ))}
          </header>

          <CvSection title="Professional Summary">
            <p className="cv-summary"><RichText parts={summary} /></p>
          </CvSection>

          <CvSection title="Experience">
            {experience.map((job) => (
              <div key={`${job.org}-${job.role}`} className="cv-entry">
                <SubHeading {...job} />
                <Bullets items={job.bullets} />
              </div>
            ))}
          </CvSection>

          <CvSection title="Projects">
            {cvProjects.map((project) => (
              <div key={project.id} className="cv-entry">
                {/* The template's \resumeProjectHeading: name + dates, then the tech stack. */}
                <div className="cv-heading">
                  <div className="cv-row cv-row--small">
                    <strong><RichText parts={project.name} /></strong>
                    <em><RichText parts={project.dates} /></em>
                  </div>
                  <div className="cv-row--small">
                    <em>{project.tech}</em>
                  </div>
                </div>
                <Bullets items={project.bullets} />
              </div>
            ))}
          </CvSection>

          <CvSection title="Publications">
            <AsideList items={cvPublications} />
          </CvSection>

          <CvSection title="Problem Solving">
            <AsideList items={problemSolving} />
          </CvSection>

          <CvSection title="Programming Contests">
            <AsideList items={programmingContests} />
          </CvSection>

          <CvSection title="Achievements">
            <AsideList items={cvAchievements} />
          </CvSection>

          <CvSection title="Certifications">
            <AsideList items={certifications} />
          </CvSection>

          <CvSection title="Skills">
            <ul className="cv-skills">
              {cvSkills.map((skill) => (
                <li key={skill.label}>
                  <strong>{skill.label}:</strong> <RichText parts={skill.value} />
                </li>
              ))}
            </ul>
          </CvSection>

          <CvSection title="Education">
            {education.map((school) => (
              <div key={school.org} className="cv-entry">
                <SubHeading {...school} />
              </div>
            ))}
          </CvSection>
        </article>
      </main>
      <Footer />
    </>
  )
}
