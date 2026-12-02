import { ArrowDownLeft, ArrowUpRight, MoreHorizontal, ShoppingBag, Utensils } from 'lucide-react'

const recentItems = [
  { name: 'Monthly salary', detail: 'Income · Today', amount: '+₹52,000', icon: ArrowDownLeft, kind: 'positive' },
  { name: 'Market Street', detail: 'Groceries · Yesterday', amount: '−₹2,450', icon: ShoppingBag, kind: '' },
  { name: 'The Daily Table', detail: 'Dining · 28 Nov', amount: '−₹1,300', icon: Utensils, kind: '' },
]

function SpendingChart({ large = false }) {
  return (
    <div className={`preview-chart${large ? ' preview-chart-large' : ''}`} aria-label="Illustrative spending trend chart">
      <div className="preview-chart-grid"><span /><span /><span /></div>
      <svg viewBox="0 0 420 125" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="preview-area" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#b8f34b" stopOpacity=".2" />
            <stop offset="1" stopColor="#b8f34b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path className="preview-chart-area" d="M0 95 C28 89 39 83 65 88 S104 99 128 72 S164 81 188 63 S226 69 250 51 S284 58 309 38 S344 51 366 25 S399 31 420 13 V125 H0Z" />
        <path className="preview-chart-line" d="M0 95 C28 89 39 83 65 88 S104 99 128 72 S164 81 188 63 S226 69 250 51 S284 58 309 38 S344 51 366 25 S399 31 420 13" />
        <circle cx="366" cy="25" r="4" />
      </svg>
      <div className="preview-chart-labels"><span>01 Dec</span><span>08 Dec</span><span>15 Dec</span><span>22 Dec</span></div>
    </div>
  )
}

function TransactionRows({ compact = false }) {
  return (
    <div className={`preview-transaction-list${compact ? ' is-compact' : ''}`}>
      {recentItems.slice(0, compact ? 2 : 3).map((item) => {
        const Icon = item.icon
        return (
          <div className="preview-transaction" key={item.name}>
            <span className={`preview-transaction-icon ${item.kind}`}><Icon size={15} /></span>
            <span className="preview-transaction-label"><strong>{item.name}</strong><small>{item.detail}</small></span>
            <strong className={`preview-transaction-amount ${item.kind}`}>{item.amount}</strong>
          </div>
        )
      })}
    </div>
  )
}

export function DashboardPreview({ showcase = false }) {
  return (
    <div className={`landing-dashboard-stage${showcase ? ' is-showcase' : ''}`}>
      <div className="preview-orbit preview-orbit-one" />
      <div className="preview-orbit preview-orbit-two" />
      <div className="landing-dashboard-window">
        <div className="preview-window-topbar">
          <div className="preview-window-brand"><span className="preview-mini-mark">F</span><span>FinWise</span></div>
          <span className="preview-window-label">ILLUSTRATIVE SAMPLE · NOT ACCOUNT DATA</span>
          <MoreHorizontal size={19} className="text-slate-500" />
        </div>

        <div className="preview-window-content">
          <div className="preview-dashboard-heading">
            <div><small>MONDAY, 1 DECEMBER</small><h3>Good morning, Alex</h3></div>
            <span className="preview-period">This month <span>⌄</span></span>
          </div>

          <div className="preview-overview-grid">
            <div className="preview-balance-block">
              <span>Total balance</span>
              <strong>₹48,250<span>.00</span></strong>
              <div className="preview-balance-note"><span className="preview-trend-pill">↗ 8.4%</span><small>vs. last month</small></div>
            </div>
            <div className="preview-stat-block">
              <span className="preview-stat-icon income"><ArrowDownLeft size={15} /></span>
              <small>INCOME</small><strong>₹52,000</strong><i>Received this month</i>
            </div>
            <div className="preview-stat-block">
              <span className="preview-stat-icon expense"><ArrowUpRight size={15} /></span>
              <small>EXPENSES</small><strong>₹3,750</strong><i>Spent this month</i>
            </div>
          </div>

          <div className="preview-panels-row">
            <section className="preview-chart-panel">
              <div className="preview-panel-heading"><div><strong>Cash flow</strong><small>Income & expenses</small></div><span className="preview-chart-period">6 months</span></div>
              <SpendingChart />
            </section>
            <section className="preview-budget-panel">
              <div className="preview-panel-heading"><div><strong>Monthly budget</strong><small>Living expenses</small></div><span className="preview-budget-dots">•••</span></div>
              <strong className="preview-budget-value">₹12,400<small> of ₹18,000</small></strong>
              <div className="preview-budget-track"><span /></div>
              <div className="preview-budget-foot"><small>69% used</small><small>₹5,600 left</small></div>
              <div className="preview-budget-category"><span className="preview-budget-dot" /> Everyday spending <b>On track</b></div>
            </section>
          </div>

          <section className="preview-recent-panel">
            <div className="preview-panel-heading"><div><strong>Recent transactions</strong><small>Your latest activity</small></div><span className="preview-text-link">View all</span></div>
            <TransactionRows compact={showcase} />
          </section>
        </div>
      </div>

      {!showcase && (
        <div className="preview-floating-card">
          <span className="preview-floating-icon"><span /></span>
          <div><small>MONTHLY SAVINGS</small><strong>₹8,400</strong><span>+12% from last month</span></div>
          <span className="preview-sparkline" aria-hidden="true"><i /><i /><i /><i /><i /><i /><i /></span>
        </div>
      )}
      {showcase && (
        <div className="preview-showcase-categories">
          <small>SPENDING MIX</small>
          <div><span className="category-ring" /><span>Housing <b>₹12,400</b></span></div>
          <div><span className="category-ring ring-lime" /><span>Food <b>₹4,800</b></span></div>
          <div><span className="category-ring ring-blue" /><span>Transport <b>₹2,100</b></span></div>
        </div>
      )}
    </div>
  )
}

export function MiniCashFlowChart() {
  return <SpendingChart large />
}

export function MiniTransactions() {
  return <TransactionRows />
}
