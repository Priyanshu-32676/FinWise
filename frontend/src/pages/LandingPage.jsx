import { ArrowDown, ArrowRight, Check, CircleDollarSign, LockKeyhole, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CallToAction } from '../components/landing/CallToAction'
import { DashboardPreview } from '../components/landing/DashboardPreview'
import { FeatureShowcase } from '../components/landing/FeatureShowcase'
import { HowItWorks } from '../components/landing/HowItWorks'
import { LandingFooter } from '../components/landing/LandingFooter'
import { LandingNavbar } from '../components/landing/LandingNavbar'
import { ProductShowcase } from '../components/landing/ProductShowcase'
import { Reveal } from '../components/landing/Reveal'
import { SecuritySection } from '../components/landing/SecuritySection'
import { TrustStrip } from '../components/landing/TrustStrip'
import './landing.css'

const heroPromises = [
  { icon: LockKeyhole, label: 'Privacy-focused' },
  { icon: Check, label: 'Built for clarity' },
  { icon: Sparkles, label: 'Smarter financial habits' },
]

export function LandingPage() {
  return (
    <div className="landing-page">
      <LandingNavbar />
      <main>
        <section className="landing-hero">
          <div className="landing-hero-grid">
            <div className="landing-hero-copy">
              <span className="landing-hero-badge"><span /> PERSONAL FINANCE, REIMAGINED</span>
              <h1>Your money.<br />Your moves.<br /><span>Your future.</span></h1>
              <p className="landing-hero-description">Take control of your finances with a smarter way to track spending, manage budgets, and understand where every rupee goes.</p>
              <div className="landing-hero-actions">
                <Link className="landing-button landing-button-primary landing-button-large" to="/register">Start managing money <ArrowRight size={17} /></Link>
                <a className="landing-button landing-button-outline landing-button-large" href="#product">Explore FinWise <ArrowDown size={16} /></a>
              </div>
              <div className="landing-hero-promises">
                {heroPromises.map(({ icon: Icon, label }) => <span key={label}><Icon size={14} />{label}</span>)}
              </div>
            </div>
            <Reveal className="landing-hero-visual">
              <DashboardPreview />
            </Reveal>
          </div>
          <div className="landing-hero-bottomline"><span>MAKE SPACE FOR BETTER MONEY DECISIONS</span><CircleDollarSign size={16} /><span>BUILT AROUND YOUR REAL LIFE</span></div>
        </section>
        <TrustStrip />
        <FeatureShowcase />
        <ProductShowcase />
        <HowItWorks />
        <SecuritySection />
        <CallToAction />
      </main>
      <LandingFooter />
    </div>
  )
}
