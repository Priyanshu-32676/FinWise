import { ArrowDownLeft, ArrowUpRight, Pencil, Trash2 } from 'lucide-react'
import { formatDate, transactionAmount, transactionType } from '../../utils/finance'
import { EmptyState } from '../ui/Feedback'

export function TransactionList({ transactions, formatCurrency, onEdit, onDelete, compact = false }) {
  if (!transactions.length) {
    return (
      <EmptyState
        title="No transactions found"
        description={compact ? 'Your latest activity will show up here.' : 'Try a different search or add your first transaction.'}
      />
    )
  }

  return (
    <>
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full min-w-[660px] border-collapse text-left">
          <thead>
            <tr className="border-b border-slate-800 text-[11px] uppercase tracking-[0.12em] text-slate-500">
              <th className="pb-3 pl-2 font-medium">Transaction</th>
              <th className="pb-3 font-medium">Category</th>
              <th className="pb-3 font-medium">Date</th>
              <th className="pb-3 text-right font-medium">Amount</th>
              {!compact && <th className="pb-3 pr-2 text-right font-medium">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => {
              const isIncome = transactionType(transaction) === 'INCOME'
              return (
                <tr key={transaction.id} className="border-b border-slate-800/70 last:border-0 hover:bg-slate-800/20">
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-3">
                      <span className={`flex h-9 w-9 items-center justify-center rounded-xl ${isIncome ? 'bg-emerald-400/10 text-emerald-300' : 'bg-slate-800 text-slate-300'}`}>
                        {isIncome ? <ArrowDownLeft size={17} /> : <ArrowUpRight size={17} />}
                      </span>
                      <div className="min-w-0">
                        <p className="max-w-64 truncate text-sm font-medium text-white">{transaction.merchant}</p>
                        {transaction.description && <p className="max-w-64 truncate text-xs text-slate-500">{transaction.description}</p>}
                      </div>
                    </div>
                  </td>
                  <td className="py-4 text-sm text-slate-400">{transaction.category}</td>
                  <td className="py-4 text-sm text-slate-400">{formatDate(transaction.transactionDate)}</td>
                  <td className={`py-4 text-right text-sm font-semibold ${isIncome ? 'text-emerald-300' : 'text-white'}`}>
                    {isIncome ? '+' : '−'}{formatCurrency(transactionAmount(transaction))}
                  </td>
                  {!compact && (
                    <td className="py-4 pr-2">
                      <div className="flex justify-end gap-1">
                        <button type="button" onClick={() => onEdit(transaction)} className="rounded-lg p-2 text-slate-500 hover:bg-slate-800 hover:text-white" aria-label={`Edit ${transaction.merchant}`}>
                          <Pencil size={15} />
                        </button>
                        <button type="button" onClick={() => onDelete(transaction)} className="rounded-lg p-2 text-slate-500 hover:bg-rose-500/10 hover:text-rose-300" aria-label={`Delete ${transaction.merchant}`}>
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  )}
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y divide-slate-800 md:hidden">
        {transactions.map((transaction) => {
          const isIncome = transactionType(transaction) === 'INCOME'
          return (
            <article key={transaction.id} className="flex items-center gap-3 py-4 first:pt-1 last:pb-1">
              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${isIncome ? 'bg-emerald-400/10 text-emerald-300' : 'bg-slate-800 text-slate-300'}`}>
                {isIncome ? <ArrowDownLeft size={18} /> : <ArrowUpRight size={18} />}
              </span>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-medium text-white">{transaction.merchant}</p>
                <p className="mt-1 truncate text-xs text-slate-500">{transaction.category} · {formatDate(transaction.transactionDate)}</p>
              </div>
              <div className="text-right">
                <p className={`whitespace-nowrap text-sm font-semibold ${isIncome ? 'text-emerald-300' : 'text-white'}`}>
                  {isIncome ? '+' : '−'}{formatCurrency(transactionAmount(transaction))}
                </p>
                {!compact && (
                  <div className="mt-1 flex justify-end">
                    <button type="button" onClick={() => onEdit(transaction)} className="p-1.5 text-slate-500 hover:text-white" aria-label={`Edit ${transaction.merchant}`}><Pencil size={14} /></button>
                    <button type="button" onClick={() => onDelete(transaction)} className="p-1.5 text-slate-500 hover:text-rose-300" aria-label={`Delete ${transaction.merchant}`}><Trash2 size={14} /></button>
                  </div>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </>
  )
}
