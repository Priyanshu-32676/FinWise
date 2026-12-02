import { useState } from 'react'
import { Button } from '../ui/Button'

function todayString() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`
}

export function TransactionForm({ transaction, categories, busy, error, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({
    merchant: transaction?.merchant || '',
    amount: transaction?.amount ?? '',
    category: transaction?.category || '',
    transactionType: transaction?.transactionType?.toUpperCase() || 'EXPENSE',
    transactionDate: String(transaction?.transactionDate || todayString()).slice(0, 10),
    description: transaction?.description || '',
  }))
  const [validationError, setValidationError] = useState('')

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setValidationError('')
    if (!values.merchant.trim() || !values.category.trim() || !values.transactionDate) {
      setValidationError('Merchant, category, and date are required.')
      return
    }
    if (!Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) {
      setValidationError('Enter an amount greater than zero.')
      return
    }
    if (values.merchant.trim().length > 100 || values.description.length > 255) {
      setValidationError('Merchant must be 100 characters or fewer and description 255 or fewer.')
      return
    }

    await onSubmit({
      merchant: values.merchant.trim(),
      amount: Number(values.amount),
      category: values.category.trim(),
      transactionType: values.transactionType,
      transactionDate: values.transactionDate,
      description: values.description.trim(),
    })
  }

  const fieldClass = 'mt-1.5 w-full rounded-xl border border-slate-700 bg-[#0a1117] px-3.5 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-emerald-400'
  const labelClass = 'text-xs font-medium text-slate-300'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <span className={labelClass}>Transaction type</span>
        <div className="mt-2 grid grid-cols-2 gap-2">
          {[
            ['EXPENSE', 'Expense'],
            ['INCOME', 'Income'],
          ].map(([value, label]) => (
            <button
              key={value}
              type="button"
              onClick={() => update('transactionType', value)}
              className={`rounded-xl border px-3 py-2.5 text-sm font-medium transition ${
                values.transactionType === value
                  ? value === 'INCOME'
                    ? 'border-emerald-400/40 bg-emerald-400/10 text-emerald-300'
                    : 'border-rose-400/40 bg-rose-400/10 text-rose-300'
                  : 'border-slate-700 bg-slate-800/60 text-slate-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className={labelClass}>
          Merchant
          <input className={fieldClass} value={values.merchant} maxLength={100} onChange={(event) => update('merchant', event.target.value)} placeholder="e.g. Grocery store" required />
        </label>
        <label className={labelClass}>
          Amount
          <input className={fieldClass} type="number" min="0.01" step="0.01" value={values.amount} onChange={(event) => update('amount', event.target.value)} placeholder="0.00" required />
        </label>
        <label className={labelClass}>
          Category
          <input className={fieldClass} list="transaction-categories" value={values.category} maxLength={80} onChange={(event) => update('category', event.target.value)} placeholder="Choose or enter a category" required />
          <datalist id="transaction-categories">
            {categories.map((category) => <option key={category} value={category} />)}
          </datalist>
        </label>
        <label className={labelClass}>
          Date
          <input className={fieldClass} type="date" value={values.transactionDate} onChange={(event) => update('transactionDate', event.target.value)} required />
        </label>
      </div>

      <label className={labelClass}>
        Description <span className="font-normal text-slate-500">(optional)</span>
        <textarea className={`${fieldClass} min-h-20 resize-y`} value={values.description} maxLength={255} onChange={(event) => update('description', event.target.value)} placeholder="Add a note" />
      </label>

      {(validationError || error) && (
        <p className="rounded-xl border border-rose-500/20 bg-rose-500/5 px-3 py-2 text-sm text-rose-200" role="alert">
          {validationError || error}
        </p>
      )}

      <div className="flex flex-col-reverse gap-2 pt-1 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy}>
          {busy ? 'Saving…' : transaction ? 'Save changes' : 'Add transaction'}
        </Button>
      </div>
    </form>
  )
}
