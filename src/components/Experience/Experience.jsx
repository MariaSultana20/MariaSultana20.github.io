import { useRef, useState } from 'react'
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useSpring } from 'framer-motion'
import { HiExternalLink } from 'react-icons/hi'
import Section from '../Section/Section'
import { experience } from '../../data/experience'
import { revealWithDelay } from '../../lib/motion'
import './Experience.css'

// Distance from the top of an item to the centre of its dot (CSS: top 22px + half of 16px).
const DOT_CENTER = 30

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
    // offsetTop = an item's distance from the top of the list (its frame.minY).
    const count = [...list.children].filter((item) => item.offsetTop + DOT_CENTER <= lineEnd).length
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
              {/* The dot on the line. Decorative, so hidden from screen readers.
                  It fills in once the progress line reaches it; the current job also pulses. */}
              <span
                className={[
                  'timeline__dot',
                  index < reachedCount && 'timeline__dot--reached',
                  index === 0 && 'timeline__dot--current',
                ]
                  .filter(Boolean)
                  .join(' ')}
                aria-hidden="true"
              />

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

                <ul className="timeline__bullets">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>

                {/* `&&` renders the right side only if the left side is truthy, like `if let`. */}
                {job.tech && (
                  <ul className="tag-list" aria-label="Technologies">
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
            </motion.li>
          ))}
        </ol>
      </div>
    </Section>
  )
}
