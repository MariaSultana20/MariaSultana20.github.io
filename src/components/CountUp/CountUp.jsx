import { useEffect, useRef, useState } from 'react'
import { animate, useInView, useReducedMotion } from 'framer-motion'

// Formats 1600 → "1,600" and 3.73 → "3.73" (with the given number of decimals).
function format(number, decimals) {
  return number.toLocaleString('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })
}

/**
 * A number that counts up from 0 to `value` the first time it scrolls on screen.
 * Used by the About stat tiles and the Competitive Programming cards.
 * With Reduce Motion on, it shows the final value straight away.
 */
export default function CountUp({ value, prefix = '', suffix = '', decimals = 0, duration = 1.6 }) {
  const ref = useRef(null)
  // useInView flips to true the first time the element scrolls on screen. `once` keeps it true.
  const isInView = useInView(ref, { once: true, margin: '-60px' })
  const reduceMotion = useReducedMotion()
  const [current, setCurrent] = useState(0)

  useEffect(() => {
    if (!isInView || reduceMotion) return
    // animate() tweens a number from 0 to `value`, calling onUpdate on every frame.
    const controls = animate(0, value, {
      duration,
      ease: 'easeOut',
      onUpdate: (latest) => setCurrent(latest),
    })
    return () => controls.stop() // cleanup: stop the tween if the element goes away mid-count
  }, [isInView, value, duration, reduceMotion])

  const shown = reduceMotion ? value : current

  return (
    <span ref={ref}>
      {/* Screen readers hear the final value once; the counting digits are hidden from them. */}
      <span className="sr-only">{`${prefix}${format(value, decimals)}${suffix}`}</span>
      <span aria-hidden="true">{`${prefix}${format(shown, decimals)}${suffix}`}</span>
    </span>
  )
}
