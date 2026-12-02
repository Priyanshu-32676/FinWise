import { Link } from 'react-router-dom'

export function Brand({ light = false }) {
  return (
    <Link to="/" className="landing-brand" aria-label="FinWise home">
      <svg className="landing-brand-mark" viewBox="0 0 36 36" role="img" aria-hidden="true">
        <path d="M18 2.5 33.5 18 18 33.5 2.5 18 18 2.5Z" />
        <path d="M11 23V13h4v10m2-5 3-3 5 5" />
        <circle cx="25" cy="15" r="1.5" />
      </svg>
      <span className={light ? 'text-white' : ''}>FinWise</span>
    </Link>
  )
}
