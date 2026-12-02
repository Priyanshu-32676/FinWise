import { useCallback, useEffect, useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import { BudgetCard } from '../components/budgets/BudgetCard'
import { BudgetForm } from '../components/budgets/BudgetForm'
import { Button } from '../components/ui/Button'
import { EmptyState, ErrorState, LoadingState } from '../components/ui/Feedback'
import { Modal } from '../components/ui/Modal'
import { PageHeader } from '../components/ui/PageHeader'
import { useAuth } from '../contexts/AuthContext'
import { useTransactions } from '../contexts/TransactionsContext'
import { budgetService } from '../services/api/budgetService'
import { getApiErrorMessage } from '../services/api/client'
import { getBudgetSpent } from '../utils/finance'

export function BudgetsPage() {
  const { transactions } = useTransactions()
  const { logout } = useAuth()
  const [budgets, setBudgets] = useState([])
  const [loading, setLoading] = useState(true)
  const [loadError, setLoadError] = useState('')
  const [editing, setEditing] = useState(null)
  const [formOpen, setFormOpen] = useState(false)
  const [deleting, setDeleting] = useState(null)
  const [formError, setFormError] = useState('')
  const [actionError, setActionError] = useState('')
  const [busy, setBusy] = useState(false)

  const loadBudgets = useCallback(async () => {
    setLoading(true)
    setLoadError('')
    try {
      setBudgets(await budgetService.list())
    } catch (requestError) {
      setLoadError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadBudgets()
  }, [loadBudgets])

  const categories = useMemo(
    () => [...new Set(transactions.map((transaction) => transaction.category).filter(Boolean))].sort(),
    [transactions],
  )

  function closeForm() {
    setFormOpen(false)
    setEditing(null)
    setFormError('')
  }

  async function saveBudget(values) {
    setBusy(true)
    setFormError('')
    const month = `${values.month}-01`
    const spentAmount = getBudgetSpent({ category: values.category, month }, transactions)
    const payload = {
      category: values.category,
      limitAmount: values.limitAmount,
      spentAmount,
      month,
    }
    try {
      if (editing) {
        await budgetService.update(editing.id, payload)
      } else {
        await budgetService.create(payload)
      }
      closeForm()
      await loadBudgets()
    } catch (requestError) {
      setFormError(getApiErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  async function confirmDelete() {
    if (!deleting) return
    setBusy(true)
    setActionError('')
    try {
      await budgetService.remove(deleting.id)
      setDeleting(null)
      await loadBudgets()
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  const totalLimit = budgets.reduce((sum, budget) => sum + (Number(budget.limitAmount) || 0), 0)
  const totalSpent = budgets.reduce((sum, budget) => sum + getBudgetSpent(budget, transactions), 0)

  return (
    <>
      <PageHeader
        eyebrow="Plan with intention"
        title="Budgets"
        description="Set category limits and keep an eye on spending using your recorded expenses."
        actions={<Button onClick={() => { setEditing(null); setFormError(''); setFormOpen(true) }}><Plus size={16} /> New budget</Button>}
      />

      {loadError && <div className="mb-5"><ErrorState message={loadError} onRetry={loadBudgets} onSignIn={logout} /></div>}

      {!loading && !loadError && budgets.length > 0 && (
        <div className="mb-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Combined budget limits</p>
            <p className="mt-3 text-2xl font-semibold text-white">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(totalLimit)}</p>
            <p className="mt-1 text-xs text-slate-500">Across {budgets.length} saved {budgets.length === 1 ? 'budget' : 'budgets'}</p>
          </div>
          <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-5">
            <p className="text-sm text-slate-400">Spending tracked by budgets</p>
            <p className="mt-3 text-2xl font-semibold text-white">{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 }).format(totalSpent)}</p>
            <p className="mt-1 text-xs text-slate-500">Calculated from live expense transactions</p>
          </div>
        </div>
      )}

      {actionError && <p className="mb-5 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-sm text-rose-200" role="alert">{actionError}</p>}

      {loading ? <LoadingState label="Loading budgets…" /> : !loadError && budgets.length === 0 ? (
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70">
          <EmptyState
            title="Start with a spending limit"
            description="Create a category budget to compare your planned limit with actual expenses from your account."
            action={<Button onClick={() => { setEditing(null); setFormError(''); setFormOpen(true) }}><Plus size={16} /> Create a budget</Button>}
          />
        </div>
      ) : !loadError && (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {budgets.map((budget) => (
            <BudgetCard
              key={budget.id}
              budget={budget}
              spent={getBudgetSpent(budget, transactions)}
              onEdit={(item) => { setEditing(item); setFormError(''); setFormOpen(true) }}
              onDelete={(item) => { setDeleting(item); setActionError('') }}
            />
          ))}
        </div>
      )}

      {formOpen && (
        <Modal
          title={editing ? 'Edit budget' : 'Create a budget'}
          description="Your limits are saved to your FinWise account."
          onClose={closeForm}
        >
          <BudgetForm
            key={editing?.id || 'new-budget'}
            budget={editing}
            categories={categories}
            busy={busy}
            error={formError}
            onSubmit={saveBudget}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete budget?" description={`This will remove the ${deleting.category} budget from your account.`} onClose={() => !busy && setDeleting(null)}>
          {actionError && <p className="mb-4 text-sm text-rose-200" role="alert">{actionError}</p>}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" disabled={busy} onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="danger" disabled={busy} onClick={confirmDelete}>{busy ? 'Deleting…' : 'Delete budget'}</Button>
          </div>
        </Modal>
      )}
    </>
  )
}
