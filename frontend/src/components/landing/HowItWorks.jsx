import { ArrowRight, ChartNoAxesCombined, CircleUserRound, ReceiptText } from 'lucide-react'
import { Reveal } from './Reveal'

const steps = [
  { number: '01', icon: CircleUserRound, title: 'Create your account', description: 'Set up your secure personal account and make the space your own.' },
  { number: '02', icon: ReceiptText, title: 'Track your finances', description: 'Record income, expenses, and monthly budgets as life happens.' },
  { number: '03', icon: ChartNoAxesCombined, title: 'Take control', description: 'Use your financial insights to make more confident decisions.' },
]

export function HowItWorks() {
  return (
    <section className="landing-section landing-how" id="how-it-works">
      <Reveal>
        <div className="landing-section-heading">
          <p className="landing-kicker">A simple rhythm</p>
          <h2>Simple by design.<br /><span>Powerful in practice.</span></h2>
        </div>
      </Reveal>
      <div className="landing-steps">
        <div className="landing-step-line" />
        {steps.map(({ number, icon: Icon, title, description }, index) => (
          <Reveal key={number} delay={index * 100} className="landing-step">
            <div className="landing-step-number">{number}<span><Icon size={20} /></span></div>
            <h3>{title}</h3>
            <p>{description}</p>
          </Reveal>
        ))}
        <ArrowRight className="landing-step-end" size={17} />
      </div>
    </section>
  )
}
