import { AlertTriangle, Check, Pencil, Trash2 } from 'lucide-react'
import { formatDate } from '../../utils/finance'

const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
}).format(Number(amount) || 0)

export function BudgetCard({ budget, spent, onEdit, onDelete }) {
  const limit = Number(budget.limitAmount) || 0
  const percentage = limit > 0 ? (spent / limit) * 100 : 0
  const exceeded = percentage >= 100
  const warning = percentage >= 80 && !exceeded
  const progressColor = exceeded ? 'bg-rose-400' : warning ? 'bg-amber-300' : 'bg-emerald-400'
  const alertTone = exceeded
    ? 'border-rose-400/20 bg-rose-400/5 text-rose-200'
    : warning
      ? 'border-amber-300/20 bg-amber-300/5 text-amber-100'
      : 'border-emerald-400/15 bg-emerald-400/5 text-emerald-200'

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-base font-semibold text-white">{budget.category}</p>
          <p className="mt-1 text-xs text-slate-500">{formatDate(budget.month)}</p>
        </div>
        <div className="flex shrink-0 gap-1">
          <button type="button" onClick={() => onEdit(budget)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white" aria-label={`Edit ${budget.category} budget`}><Pencil size={15} /></button>
          <button type="button" onClick={() => onDelete(budget)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-300" aria-label={`Delete ${budget.category} budget`}><Trash2 size={15} /></button>
        </div>
      </div>

      <div className="mt-6 flex items-end justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">Spent</p>
          <p className="mt-1 text-lg font-semibold text-white">{formatCurrency(spent)}</p>
        </div>
        <p className="text-right text-sm text-slate-400">of {formatCurrency(limit)}</p>
      </div>
      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-800" role="progressbar" aria-label={`${budget.category} budget used`} aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.min(percentage, 100)}>
        <div className={`h-full rounded-full transition-all ${progressColor}`} style={{ width: `${Math.min(percentage, 100)}%` }} />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3 text-xs">
        <span className="text-slate-500">{Math.round(percentage)}% used</span>
        <span className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 ${alertTone}`}>
          {exceeded || warning ? <AlertTriangle size={13} /> : <Check size={13} />}
          {exceeded ? 'Over budget' : warning ? 'Near limit' : 'On track'}
        </span>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        {exceeded ? `${formatCurrency(spent - limit)} over limit` : `${formatCurrency(limit - spent)} remaining`}
      </p>
    </article>
  )
}
