import { Link } from 'react-router-dom'

export function OrbitMark() {
  return (
    <img className="orbit-mark" src="/orbit.svg" width="240" height="120" alt="" />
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
