import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Reveal } from './Reveal'

export function CallToAction() {
  return (
    <section className="landing-cta-section">
      <Reveal className="landing-cta-card">
        <div className="landing-cta-glow" />
        <p className="landing-kicker">A better relationship with money starts here</p>
        <h2>Make your money<br /><span>make more sense.</span></h2>
        <p>Start building a clearer relationship with your finances today.</p>
        <div className="landing-cta-actions">
          <Link className="landing-button landing-button-primary" to="/register">Create your account <ArrowRight size={16} /></Link>
          <Link className="landing-button landing-button-outline" to="/login">Sign in</Link>
        </div>
      </Reveal>
    </section>
  )
}
