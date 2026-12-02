
import {
  ArrowDownLeft,
  ArrowUpRight,
  CalendarDays,
  CarFront,
  Coffee,
  CreditCard,
  ShoppingBag,
  Sparkles,
} from 'lucide-react'
import { Reveal } from './Reveal'

function OverviewVisual() {
  return (
    <div className="feature-overview-visual">
      <div className="feature-overview-top">
        <small>NET BALANCE</small>
        <span>DECEMBER <span>⌄</span></span>
      </div>
      <strong>₹48,250<span>.00</span></strong>
      <div className="feature-overview-rule" />
      <div className="feature-overview-stats">
        <div>
          <small><ArrowDownLeft size={13} /> Income</small>
          <b>₹52,000</b>
        </div>
        <div>
          <small><ArrowUpRight size={13} /> Expenses</small>
          <b>₹3,750</b>
        </div>
      </div>
      <div className="feature-overview-bars">
        <span /><span /><span /><span /><span /><span />
        <span /><span /><span /><span /><span /><span />
      </div>
      <div className="feature-overview-months">
        <span>JAN</span><span>APR</span><span>JUL</span><span>OCT</span><span>DEC</span>
      </div>
    </div>
  )
}

function TransactionsVisual() {
  const rows = [
    { Icon: ShoppingBag, label: 'Market Street', category: 'Groceries', amount: '−₹1,240', tone: 'amber' },
    { Icon: Coffee, label: 'Common Ground', category: 'Coffee', amount: '−₹280', tone: 'orange' },
    { Icon: ArrowUpRight, label: 'Monthly salary', category: 'Income', amount: '+₹52,000', tone: 'lime' },
  ]

  return (
    <div className="feature-transactions-visual">
      <div className="feature-list-heading">
        <span>RECENT ACTIVITY</span>
        <span>•••</span>
      </div>

      {rows.map(({ Icon, label, category, amount, tone }) => (
        <div className="feature-transaction-row" key={label}>
          <span className={`feature-transaction-icon ${tone}`}>
            <Icon size={15} />
          </span>
          <span className="feature-transaction-name">
            <b>{label}</b>
            <small>{category} · Today</small>
          </span>
          <strong className={tone === 'lime' ? 'positive' : ''}>
            {amount}
          </strong>
        </div>
      ))}
    </div>
  )
}

function BudgetVisual() {
  return (
    <div className="feature-budget-visual">
      <div className="feature-budget-heading">
        <span className="feature-budget-icon"><CreditCard size={16} /></span>
        <span>
          <b>Everyday spending</b>
          <small>DECEMBER BUDGET</small>
        </span>
        <span className="feature-kebab">•••</span>
      </div>

      <div className="feature-budget-values">
        <strong>₹12,400</strong>
        <span>of ₹18,000</span>
      </div>

      <div className="feature-budget-progress"><span /></div>

      <div className="feature-budget-footer">
        <span>69% used</span>
        <b>₹5,600 remaining</b>
      </div>
    </div>
  )
}

function AnalyticsVisual() {
  return (
    <div className="feature-analytics-visual">
      <div className="feature-chart-header">
        <span>SPENDING TREND</span>
        <b>Last 6 months⌄</b>
      </div>

      <svg
        viewBox="0 0 360 118"
        preserveAspectRatio="none"
        aria-label="Illustrative six-month spending trend"
      >
        <path
          className="feature-chart-gridline"
          d="M0 24H360M0 60H360M0 96H360"
        />
        <path
          className="feature-chart-area"
          d="M0 83 C26 77 40 56 70 66 S112 88 140 54 S190 69 214 44 S258 51 280 32 S325 49 360 18V118H0Z"
        />
        <path
          className="feature-chart-line"
          d="M0 83 C26 77 40 56 70 66 S112 88 140 54 S190 69 214 44 S258 51 280 32 S325 49 360 18"
        />
      </svg>

      <div className="feature-chart-ticks">
        <span>JUL</span><span>AUG</span><span>SEP</span>
        <span>OCT</span><span>NOV</span><span>DEC</span>
      </div>
    </div>
  )
}

function InsightsVisual() {
  return (
    <div className="feature-insights-visual">
      <div className="feature-insights-title">
        <span><Sparkles size={14} /> MONTHLY INSIGHT</span>
        <small>DECEMBER</small>
      </div>

      <p>Your dining spend is <b>18% lower</b> than last month.</p>

      <div className="feature-comparison">
        <div>
          <span>LAST MONTH</span>
          <div className="comparison-track"><i className="comparison-last" /></div>
          <b>₹5,850</b>
        </div>
        <div>
          <span>THIS MONTH</span>
          <div className="comparison-track"><i className="comparison-current" /></div>
          <b>₹4,800</b>
        </div>
      </div>
    </div>
  )
}

function RecurringVisual() {
  const rows = [
    { Icon: CreditCard, title: 'Home internet', date: 'Due in 2 days', amount: '₹899' },
    { Icon: CarFront, title: 'Transit pass', date: 'Due in 6 days', amount: '₹1,200' },
    { Icon: CalendarDays, title: 'Streaming plan', date: 'Due in 12 days', amount: '₹499' },
  ]

  return (
    <div className="feature-recurring-visual">
      {rows.map(({ Icon, title, date, amount }) => (
        <div className="feature-recurring-row" key={title}>
          <span><Icon size={15} /></span>
          <div>
            <b>{title}</b>
            <small>{date}</small>
          </div>
          <strong>{amount}</strong>
        </div>
      ))}
    </div>
  )
}

const featureCards = [
  {
    number: '01',
    eyebrow: 'FINANCIAL OVERVIEW',
    title: 'Know exactly where you stand.',
    description: 'Bring income, spending, and your current balance into one clear view.',
    visual: <OverviewVisual />,
    className: 'feature-card-overview',
  },
  {
    number: '02',
    eyebrow: 'SMART TRANSACTION TRACKING',
    title: 'Every transaction tells a story.',
    description: 'Search and organize the details behind your day-to-day money.',
    visual: <TransactionsVisual />,
    className: 'feature-card-transactions',
  },
  {
    number: '03',
    eyebrow: 'BUDGET CONTROL',
    title: 'Spend with intention.',
    description: 'Set monthly limits and see how real spending compares as the month unfolds.',
    visual: <BudgetVisual />,
    className: 'feature-card-budget',
  },
  {
    number: '04',
    eyebrow: 'FINANCIAL ANALYTICS',
    title: 'See patterns. Make better moves.',
    description: 'Turn transaction history into a perspective you can act on.',
    visual: <AnalyticsVisual />,
    className: 'feature-card-analytics',
  },
  {
    number: '05',
    eyebrow: 'MONTHLY INSIGHTS',
    title: 'Understand your habits.',
    description: 'Compare categories over time and spot meaningful changes.',
    visual: <InsightsVisual />,
    className: 'feature-card-insights',
  },
  {
    number: '06',
    eyebrow: 'RECURRING EXPENSES',
    title: 'Stay ahead of what comes next.',
    description: 'Keep upcoming regular costs visible, so fewer things catch you by surprise.',
    visual: <RecurringVisual />,
    className: 'feature-card-recurring',
  },
]

export function FeatureShowcase() {
  return (
    <section className="landing-section landing-features" id="features">
      <div className="landing-section-heading">
        <Reveal>
          <p className="landing-kicker">A clearer financial picture</p>
          <h2>
            Everything in your financial life.
            <br />
            <span>Finally, in focus.</span>
          </h2>
          <p className="landing-section-subtitle">
            Less guessing. More understanding. Better decisions.
          </p>
          <p className="landing-sample-note">
            <span /> Interface previews use illustrative sample values—not live account data.
          </p>
        </Reveal>
      </div>

      <div className="landing-feature-grid">
        {featureCards.map((feature, index) => (
          <Reveal
            key={feature.number}
            className={`landing-feature-card ${feature.className}`}
            delay={index * 45}
          >
            <div className="feature-card-copy">
              <span className="feature-index">{feature.number}</span>
              <p>{feature.eyebrow}</p>
              <h3>{feature.title}</h3>
              <span className="feature-description">{feature.description}</span>
            </div>
            <div className="feature-card-visual">{feature.visual}</div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
