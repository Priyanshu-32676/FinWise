import { useState } from 'react'
import { Button } from '../ui/Button'

function currentMonth() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function BudgetForm({ budget, categories, busy, error, onSubmit, onCancel }) {
  const [values, setValues] = useState(() => ({
    category: budget?.category || '',
    limitAmount: budget?.limitAmount ?? '',
    month: String(budget?.month || `${currentMonth()}-01`).slice(0, 7),
  }))
  const [validationError, setValidationError] = useState('')
  const fieldClass = 'mt-1.5 w-full rounded-xl border border-slate-700 bg-[#0a1117] px-3.5 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400'

  async function handleSubmit(event) {
    event.preventDefault()
    setValidationError('')
    if (!values.category.trim() || !values.month) {
      setValidationError('Category and month are required.')
      return
    }
    if (!Number.isFinite(Number(values.limitAmount)) || Number(values.limitAmount) <= 0) {
      setValidationError('Enter a budget limit greater than zero.')
      return
    }
    await onSubmit({
      category: values.category.trim(),
      limitAmount: Number(values.limitAmount),
      month: values.month,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <label className="block text-xs font-medium text-slate-300">
        Category
        <input
          className={fieldClass}
          value={values.category}
          onChange={(event) => setValues((current) => ({ ...current, category: event.target.value }))}
          list="budget-categories"
          maxLength={100}
          placeholder="e.g. Groceries"
          required
        />
        <datalist id="budget-categories">
          {categories.map((category) => <option key={category} value={category} />)}
        </datalist>
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-xs font-medium text-slate-300">
          Monthly limit
          <input
            className={fieldClass}
            type="number"
            min="0.01"
            step="0.01"
            value={values.limitAmount}
            onChange={(event) => setValues((current) => ({ ...current, limitAmount: event.target.value }))}
            placeholder="0.00"
            required
          />
        </label>
        <label className="block text-xs font-medium text-slate-300">
          Budget month
          <input
            className={fieldClass}
            type="month"
            value={values.month}
            onChange={(event) => setValues((current) => ({ ...current, month: event.target.value }))}
            required
          />
        </label>
      </div>
      <p className="rounded-xl border border-slate-700/70 bg-slate-800/40 px-3 py-2.5 text-xs leading-5 text-slate-400">
        Spending progress is calculated from your actual expense transactions for this category and month.
      </p>
      {(validationError || error) && <p className="text-sm text-rose-200" role="alert">{validationError || error}</p>}
      <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        <Button type="button" variant="secondary" onClick={onCancel}>Cancel</Button>
        <Button type="submit" disabled={busy}>{busy ? 'Saving…' : budget ? 'Save budget' : 'Create budget'}</Button>
      </div>
    </form>
  )
}
