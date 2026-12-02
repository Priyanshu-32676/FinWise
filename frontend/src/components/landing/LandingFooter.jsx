import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand } from './Brand'

const footerLinks = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'How it works', href: '#how-it-works' },
]

export function LandingFooter() {
  return (
    <footer className="landing-footer">
      <div className="landing-footer-main">
        <div className="landing-footer-brand">
          <Brand />
          <p>Clarity over chaos.</p>
        </div>
        <div className="landing-footer-links">
          <div><small>EXPLORE</small>{footerLinks.map((link) => <a key={link.href} href={link.href}>{link.label}</a>)}</div>
          <div><small>ACCOUNT</small><Link to="/login">Sign in</Link><Link to="/register">Create account <ArrowUpRight size={13} /></Link></div>
        </div>
      </div>
      <div className="landing-footer-bottom">
        <span>© {new Date().getFullYear()} FinWise. Built for better financial habits.</span>
        <span>Clarity, by design.</span>
      </div>
    </footer>
  )
}
