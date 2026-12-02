import { ArrowUpRight } from 'lucide-react'
import { Reveal } from './Reveal'
import { DashboardPreview } from './DashboardPreview'

export function ProductShowcase() {
  return (
    <section className="landing-section landing-product" id="product">
      <Reveal>
        <div className="landing-product-heading">
          <div>
            <p className="landing-kicker">The FinWise workspace</p>
            <h2>Clarity is your greatest<br /><span>financial advantage.</span></h2>
          </div>
          <p>Balance, activity, trends, and budgets—connected in one considered view.</p>
        </div>
      </Reveal>
      <Reveal className="landing-product-frame">
        <div className="landing-product-window">
          <div className="landing-product-topline">
            <span className="product-window-dot" /><span className="product-window-dot" /><span className="product-window-dot" />
            <span className="product-window-title">FINWISE · OVERVIEW</span>
            <span className="product-window-sample">Illustrative sample data</span>
          </div>
          <DashboardPreview showcase />
        </div>
        <div className="landing-product-caption">
          <span><i /> One view. A clearer picture of your money.</span>
          <span>ILLUSTRATIVE SAMPLE · NOT ACCOUNT DATA</span>
        </div>
      </Reveal>
      <div className="landing-product-link-wrap">
        <a className="landing-text-link" href="#how-it-works">See how it works <ArrowUpRight size={15} /></a>
      </div>
    </section>
  )
}
