import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { Panel } from '../ui/Panel'
import { EmptyState } from '../ui/Feedback'

export function IncomeExpenseChart({ data, formatCurrency, title = 'Income and expenses', description = 'Monthly cash flow from your recorded transactions' }) {
  const hasData = data.some((month) => month.income > 0 || month.expenses > 0)

  return (
    <Panel title={title} description={description}>
      {!hasData ? (
        <EmptyState title="Not enough activity to chart" description="Once transactions are recorded, your monthly cash flow will appear here." />
      ) : (
        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 6, left: -18, bottom: 0 }}>
              <defs>
                <linearGradient id="incomeFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#34d399" stopOpacity={0.25} />
                  <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="expenseFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#fb7185" stopOpacity={0.18} />
                  <stop offset="100%" stopColor="#fb7185" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#1e293b" strokeDasharray="4 6" vertical={false} />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#64748b', fontSize: 11 }} tickFormatter={(value) => formatCurrency(value)} />
              <Tooltip
                formatter={(value, name) => [formatCurrency(value), name === 'income' ? 'Income' : 'Expenses']}
                contentStyle={{ background: '#101820', border: '1px solid #293744', borderRadius: 12, color: '#e2e8f0' }}
                labelStyle={{ color: '#94a3b8', marginBottom: 4 }}
              />
              <Area type="monotone" dataKey="income" name="income" stroke="#34d399" strokeWidth={2.5} fill="url(#incomeFill)" />
              <Area type="monotone" dataKey="expenses" name="expenses" stroke="#fb7185" strokeWidth={2.5} fill="url(#expenseFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
      <div className="mt-4 flex flex-wrap gap-5 border-t border-slate-800 pt-4 text-xs text-slate-400">
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-emerald-400" />Income</span>
        <span className="inline-flex items-center gap-2"><i className="h-2 w-2 rounded-full bg-rose-400" />Expenses</span>
      </div>
    </Panel>
  )
}
