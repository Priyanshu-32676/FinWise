import { ArrowLeftRight, ChartNoAxesCombined, CircleCheck, Target } from 'lucide-react'

const assurances = [
  { icon: ArrowLeftRight, label: 'Track every transaction' },
  { icon: Target, label: 'Plan your monthly budget' },
  { icon: ChartNoAxesCombined, label: 'Understand your spending' },
  { icon: CircleCheck, label: 'Stay in control' },
]

export function TrustStrip() {
  return (
    <section className="landing-trust-strip" aria-label="FinWise benefits">
      <div className="landing-trust-inner">
        <p>BUILT FOR BETTER FINANCIAL HABITS</p>
        <div className="landing-trust-items">
          {assurances.map(({ icon: Icon, label }) => (
            <span key={label}><Icon size={15} />{label}</span>
          ))}
        </div>
      </div>
    </section>
  )
}
