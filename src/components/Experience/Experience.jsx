import { useId, useRef, useState } from 'react'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import {
  HiAcademicCap,
  HiChevronDown,
  HiClipboardCheck,
  HiDeviceMobile,
  HiExternalLink,
  HiUserGroup,
} from 'react-icons/hi'
import Section from '../Section/Section'
import { experience } from '../../data/experience'
import { revealWithDelay } from '../../lib/motion'
import './Experience.css'

// One icon per kind of role (the `kind` field in experience.js).
const KIND_ICONS = {
  mobile: HiDeviceMobile,
  qa: HiClipboardCheck,
  leadership: HiUserGroup,
  mentoring: HiAcademicCap,
}

export default function Experience() {
  // useRef ≈ an IBOutlet: a handle on the real DOM element after it renders.
  const listRef = useRef(null)

  // useScroll reports how far the list has moved past the middle of the screen,
  // as 0…1. 0 = the list's top is at the centre, 1 = its bottom is at the centre.
  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start center', 'end center'],
  })

  // A spring makes the line glide instead of jumping. With Reduce Motion on,
  // the line follows the scroll exactly, with no extra movement of its own.
  const reduceMotion = useReducedMotion()
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, restDelta: 0.001 })
  const lineScale = reduceMotion ? scrollYProgress : smoothProgress

  // How many dots the line has reached. Like a @State updated from a Combine sink.
  const [reachedCount, setReachedCount] = useState(0)
  useMotionValueEvent(scrollYProgress, 'change', (progress) => {
    const list = listRef.current
    if (!list) return
    const lineEnd = progress * list.offsetHeight
    // offsetTop = distance from the top of the parent (like frame.minY). An item's dot
    // centre = item top + dot top + half the dot's height. Measured, so it also fits phones.
    const count = [...list.children].filter((item) => {
      const dot = item.querySelector('.timeline__dot')
      return item.offsetTop + dot.offsetTop + dot.offsetHeight / 2 <= lineEnd
    }).length
    setReachedCount(count)
  })

  return (
    <Section id="experience" title="Experience">
      <div className="timeline-wrapper">
        {/* The teal line that fills as you scroll. scaleY 0 → 1 grows it from the top. */}
        <motion.span className="timeline__progress" style={{ scaleY: lineScale }} aria-hidden="true" />

        {/* <ol> = ordered list: the order (newest first) carries meaning. */}
        <ol className="timeline" ref={listRef}>
          {experience.map((job, index) => (
            // Each entry fades up a little after the one above it.
            <motion.li key={job.id} className="timeline__item" {...revealWithDelay(index * 0.08)}>
              {/* The badge on the line. Decorative, so hidden from screen readers.
                It lights up once the progress line reaches it; the current job is solid and pulses. */}
              <span
                className={[
                  'timeline__dot',
                  index < reachedCount && 'timeline__dot--reached',
                  index === 0 && 'timeline__dot--current',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden="true"
              >
                <JobIcon kind={job.kind} />
              </span>

              <ExperienceCard job={job} />
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

/**
 * One job's card. Jobs with `highlights` start short and get a "View details" button
 * that swaps the highlights for the full bullet list. Each card keeps its own state,
 * like a SwiftUI subview with its own @State.
 */
function ExperienceCard({ job }) {
  const [expanded, setExpanded] = useState(false)
  // useId makes an id that is unique on the page, so aria-controls can point at this card's list.
  const listId = useId()
  const reduceMotion = useReducedMotion()

  const canExpand = Boolean(job.highlights)
  const showFull = !canExpand || expanded
  const items = showFull ? job.bullets : job.highlights

  return (
    <article className="timeline__card">
      <header>
        <h3 className="timeline__role">{job.role}</h3>
        <p className="timeline__org">{job.organization}</p>
        <p className="timeline__meta">
          {/* <time> marks the text as a date for browsers and search engines. */}
          <time>{job.period}</time>
          {job.location && <span> · {job.location}</span>}
        </p>
      </header>

      {/* AnimatePresence lets the old list animate out before it leaves the DOM.
          The `key` changes between the short and full lists, so React treats them as
          two different views, and mode="wait" plays one's exit before the other's entry. */}
      <AnimatePresence initial={false} mode="wait">
        <motion.ul
          key={showFull ? 'full' : 'short'}
          id={listId}
          className="timeline__bullets"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{ duration: reduceMotion ? 0 : 0.25, ease: 'easeInOut' }}
        >
          {items.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </motion.ul>
      </AnimatePresence>

      {canExpand && (
        // aria-expanded tells screen readers whether the extra details are showing.
        <button
          type="button"
          className="timeline__toggle"
          aria-expanded={expanded}
          aria-controls={listId}
          onClick={() => setExpanded((open) => !open)}
        >
          {expanded ? 'Hide details' : 'View details'}
          <HiChevronDown className="timeline__toggle-icon" aria-hidden="true" />
        </button>
      )}

      {/* `&&` renders the right side only if the left side is truthy, like `if let`. */}
      {job.tech && (
        <ul className="tag-list timeline__tags" aria-label="Technologies">
          {job.tech.map((name) => (
            <li key={name} className="tag">
              {name}
            </li>
          ))}
        </ul>
      )}

      {job.link && (
        <a className="timeline__link" href={job.link.href} target="_blank" rel="noopener noreferrer">
          {job.link.label} <HiExternalLink aria-hidden="true" />
        </a>
      )}
    </article>
  )
}

function JobIcon({ kind }) {
  // A component kept in a variable must start with a capital letter to be used as <Icon />.
  // `??` falls back to the phone icon if `kind` is missing, like Swift's `??`.
  const Icon = KIND_ICONS[kind] ?? HiDeviceMobile
  return <Icon className="timeline__dot-icon" />
}
