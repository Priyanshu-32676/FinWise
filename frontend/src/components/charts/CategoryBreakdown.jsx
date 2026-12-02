import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Panel } from '../ui/Panel'
import { EmptyState } from '../ui/Feedback'

const COLORS = ['#34d399', '#60a5fa', '#fbbf24', '#fb7185', '#a78bfa', '#22d3ee', '#f97316', '#94a3b8']

export function CategoryBreakdown({ data, formatCurrency, title = 'Spending by category', description = 'Recorded expenses grouped by category' }) {
  const entries = data.map((item, index) => ({ ...item, color: COLORS[index % COLORS.length] }))
  const total = entries.reduce((sum, item) => sum + item.value, 0)

  return (
    <Panel title={title} description={description}>
      {!entries.length ? (
        <EmptyState title="No expenses yet" description="Expense categories will appear here after you add transactions." />
      ) : (
        <div className="grid items-center gap-5 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="h-60 min-w-0">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={entries} dataKey="value" nameKey="name" innerRadius={66} outerRadius={94} paddingAngle={3} stroke="none">
                  {entries.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip
                  formatter={(value) => [formatCurrency(value), 'Spent']}
                  contentStyle={{ background: '#101820', border: '1px solid #293744', borderRadius: 12, color: '#e2e8f0' }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-3">
            {entries.map((entry) => (
              <div key={entry.name} className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: entry.color }} />
                  <span className="truncate text-sm text-slate-300">{entry.name}</span>
                </div>
                <span className="shrink-0 text-sm font-medium text-white">{formatCurrency(entry.value)}</span>
              </div>
            ))}
            <div className="mt-4 flex justify-between border-t border-slate-800 pt-4 text-sm">
              <span className="text-slate-400">Total recorded</span>
              <span className="font-semibold text-white">{formatCurrency(total)}</span>
            </div>
          </div>
        </div>
      )}
    </Panel>
  )
}
