import { Link } from 'react-router-dom'

export function OrbitMark() {
  return (
    <svg className="orbit-mark" viewBox="0 0 40 40" aria-hidden="true">
      <g transform="rotate(16 20 20)" fill="none" stroke="currentColor">
        <circle cx="20" cy="20" r="13" strokeWidth="4" strokeDasharray="34 6.84" strokeDashoffset="-3.42" />
        <ellipse cx="20" cy="20" rx="19" ry="2.5" strokeWidth="2" fill="currentColor" />
      </g>
    </svg>
  )
}

export function Brand() {
  return (
    <Link className="brand" to="/" aria-label="MUSKI360 — Murilo Dovigo, início">
      <OrbitMark />
      <span>MUSKI360<sup>↗</sup></span>
    </Link>
  )
}
