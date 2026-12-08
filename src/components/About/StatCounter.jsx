import CountUp from '../CountUp/CountUp'

/**
 * One stat tile. Props come from the `stats` array in data/profile.js:
 * - number stats ({ value, prefix, suffix, decimals }) count up from 0
 * - text stats ({ text }) are shown as-is
 */
export default function StatCounter({ value, text, prefix, suffix, decimals, label }) {
  return (
    <div className="stat">
      <p className="stat__value">
        {/* `??` shows the text if there is one, otherwise the counting number. */}
        {text ?? <CountUp value={value} prefix={prefix} suffix={suffix} decimals={decimals} />}
      </p>
      <p className="stat__label">{label}</p>
    </div>
  )
}
