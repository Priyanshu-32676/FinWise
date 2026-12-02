import { Check, Fingerprint, KeyRound, LockKeyhole, ShieldCheck } from 'lucide-react'
import { Reveal } from './Reveal'

const safeguards = [
  'Passwords hashed with BCrypt',
  'Server-side authentication',
  'Session-based access control',
  'Protected backend endpoints',
  'Session invalidation on logout',
]

export function SecuritySection() {
  return (
    <section className="landing-security" id="security">
      <div className="landing-security-inner">
        <Reveal className="landing-security-copy">
          <p className="landing-kicker">Privacy is part of the product</p>
          <h2>Your finances are personal.<br /><span>Your control should be, too.</span></h2>
          <p className="landing-security-description">FinWise uses the security mechanisms implemented in its application—not promises beyond them.</p>
          <ul className="landing-security-list">
            {safeguards.map((item) => <li key={item}><Check size={15} />{item}</li>)}
          </ul>
          <p className="landing-security-note">Security details reflect the current project implementation.</p>
        </Reveal>
        <Reveal className="landing-security-visual" delay={100}>
          <div className="security-orbit security-orbit-outer" />
          <div className="security-orbit security-orbit-inner" />
          <div className="security-mark"><ShieldCheck size={43} strokeWidth={1.2} /></div>
          <div className="security-chip security-chip-top"><LockKeyhole size={15} /><span>Session protected</span></div>
          <div className="security-chip security-chip-left"><KeyRound size={15} /><span>BCrypt</span></div>
          <div className="security-chip security-chip-right"><Fingerprint size={15} /><span>Private by design</span></div>
          <div className="security-visual-label">A considered layer of protection</div>
        </Reveal>
      </div>
    </section>
  )
}
