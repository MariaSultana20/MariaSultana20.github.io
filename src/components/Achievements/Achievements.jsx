import { motion, useReducedMotion } from 'framer-motion'
import { FaAward, FaMedal, FaRobot } from 'react-icons/fa'
import { HiAcademicCap, HiBadgeCheck, HiExternalLink } from 'react-icons/hi'
import Section from '../Section/Section'
import CountUp from '../CountUp/CountUp'
import { achievements, education } from '../../data/achievements'
import { certifications } from '../../data/certifications'
import { reveal, revealWithDelay } from '../../lib/motion'
import './Achievements.css'

// One icon per kind of achievement (the `kind` field in achievements.js).
const KIND_ICONS = {
  contest: FaMedal,
  robotics: FaRobot,
  award: FaAward,
}

export default function Achievements() {
  return (
    <Section id="achievements" title="Achievements & Education">
      <EducationCard />

      <h3 className="achievements__heading">Achievements</h3>
      <ul className="achievements__grid">
        {achievements.map((item, index) => {
          // `??` falls back to the medal if `kind` is missing, like Swift's `??`.
          const Icon = KIND_ICONS[item.kind] ?? FaMedal
          return (
            // Tiles fade up one after another. The <li> carries the reveal and the <article>
            // the hover lift, because framer-motion's inline transform would override a CSS one.
            <motion.li key={item.id} {...revealWithDelay(index * 0.06)}>
              <article className="achievement">
                <span className="achievement__badge" aria-hidden="true">
                  <Icon />
                </span>
                <p className="achievement__title">{item.title}</p>
                {/* Date and team on one line, separated by " · " when both exist. */}
                {(item.date || item.team) && (
                  <p className="achievement__detail">{[item.date, item.team].filter(Boolean).join(' · ')}</p>
                )}
                {item.link && (
                  <a className="achievement__link" href={item.link.href} target="_blank" rel="noopener noreferrer">
                    {item.link.label} <HiExternalLink aria-hidden="true" />
                  </a>
                )}
              </article>
            </motion.li>
          )
        })}
      </ul>

      <h3 className="achievements__heading">Courses &amp; Certifications</h3>
      <ul className="achievements__grid achievements__grid--wide">
        {certifications.map((course, index) => (
          <motion.li key={course.id} {...revealWithDelay(index * 0.06)}>
            <article className="course">
              <p className="course__provider">
                <HiBadgeCheck aria-hidden="true" /> {course.provider}
              </p>
              <p className="course__title">{course.title}</p>
              <p className="achievement__detail">{[course.hours, course.date].filter(Boolean).join(' · ')}</p>
              {course.certificate && (
                <a
                  className="achievement__link"
                  href={course.certificate}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Certificate for ${course.title}`}
                >
                  Certificate <HiExternalLink aria-hidden="true" />
                </a>
              )}
            </article>
          </motion.li>
        ))}
      </ul>
    </Section>
  )
}

/** The wide education card: school details on the left, a CGPA ring on the right. */
function EducationCard() {
  return (
    <motion.article className="education-card" {...reveal}>
      <span className="education-card__icon" aria-hidden="true">
        <HiAcademicCap />
      </span>

      <div className="education-card__info">
        <p className="education-card__label">Education</p>
        <h3 className="education-card__school">{education.institution}</h3>
        <p className="education-card__degree">{education.degree}</p>
        <p className="education-card__meta">
          <time>{education.period}</time> · {education.location}
        </p>
      </div>

      <CgpaRing gpa={education.gpa} scale={education.gpaScale} />
    </motion.article>
  )
}

/**
 * A ring that fills to gpa / scale (3.73 / 4 ≈ 93%) while the number counts up.
 * SVG is the web's vector drawing format, like drawing a Path in SwiftUI.
 */
function CgpaRing({ gpa, scale }) {
  const reduceMotion = useReducedMotion()
  const fraction = gpa / scale

  return (
    <div className="cgpa-ring">
      {/* viewBox sets the drawing's own coordinate space; CSS then scales it to any size. */}
      <svg className="cgpa-ring__svg" viewBox="0 0 120 120" aria-hidden="true">
        <circle className="cgpa-ring__track" cx="60" cy="60" r="52" />
        {/* pathLength 0 → fraction draws the arc, like trimming a shape with .trim(from:to:). */}
        <motion.circle
          className="cgpa-ring__fill"
          cx="60"
          cy="60"
          r="52"
          initial={{ pathLength: reduceMotion ? fraction : 0 }}
          whileInView={{ pathLength: fraction }}
          viewport={{ once: true }}
          transition={{ duration: 1.6, ease: 'easeOut' }}
        />
      </svg>
      <p className="cgpa-ring__value">
        <CountUp value={gpa} decimals={2} />
        <span className="cgpa-ring__scale">CGPA / {scale.toFixed(2)}</span>
      </p>
    </div>
  )
}
