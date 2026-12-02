import { useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand } from './Brand'

const navigation = [
  { label: 'Product', href: '#product' },
  { label: 'Features', href: '#features' },
  { label: 'Security', href: '#security' },
  { label: 'How it works', href: '#how-it-works' },
]

export function LandingNavbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
  }

  return (
    <header className="landing-navbar">
      <div className="landing-navbar-inner">
        <Brand />
        <nav className="landing-nav-links" aria-label="Main navigation">
          {navigation.map((item) => <a key={item.href} href={item.href}>{item.label}</a>)}
        </nav>
        <div className="landing-nav-actions">
          <Link className="landing-signin" to="/login">Sign in</Link>
          <Link className="landing-button landing-button-primary landing-nav-cta" to="/register">
            Get started <ArrowUpRight size={15} />
          </Link>
        </div>
        <button
          type="button"
          className="landing-menu-button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="landing-mobile-menu" aria-label="Mobile navigation">
          {navigation.map((item) => <a key={item.href} href={item.href} onClick={closeMenu}>{item.label}</a>)}
          <Link to="/login" onClick={closeMenu}>Sign in</Link>
          <Link className="landing-mobile-cta" to="/register" onClick={closeMenu}>Get started <ArrowUpRight size={15} /></Link>
        </nav>
      )}
    </header>
  )
}
