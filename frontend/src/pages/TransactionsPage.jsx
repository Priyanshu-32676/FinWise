import { useEffect, useMemo, useState } from 'react'
import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import { TransactionForm } from '../components/transactions/TransactionForm'
import { TransactionList } from '../components/transactions/TransactionList'
import { Button } from '../components/ui/Button'
import { ErrorState, LoadingState } from '../components/ui/Feedback'
import { Modal } from '../components/ui/Modal'
import { PageHeader } from '../components/ui/PageHeader'
import { Panel } from '../components/ui/Panel'
import { useAuth } from '../contexts/AuthContext'
import { useTransactions } from '../contexts/TransactionsContext'
import { getApiErrorMessage } from '../services/api/client'
import { transactionDateValue, transactionType } from '../utils/finance'

const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
}).format(Number(amount) || 0)

export function TransactionsPage() {
  const {
    transactions,
    loading,
    error: loadError,
    refresh,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions()
  const { logout } = useAuth()
  const [searchParams, setSearchParams] = useSearchParams()
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('ALL')
  const [categoryFilter, setCategoryFilter] = useState('ALL')
  const [sortBy, setSortBy] = useState('date-newest')
  const [editing, setEditing] = useState(null)
  const [deleting, setDeleting] = useState(null)
  const [formError, setFormError] = useState('')
  const [busy, setBusy] = useState(false)
  const [actionError, setActionError] = useState('')
  const isFormOpen = searchParams.get('new') === '1' || Boolean(editing)
  const categories = useMemo(
    () => [...new Set(transactions.map((transaction) => transaction.category).filter(Boolean))].sort(),
    [transactions],
  )

  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditing(null)
      setFormError('')
    }
  }, [searchParams])

  const filtered = useMemo(() => {
    const query = search.trim().toLocaleLowerCase()
    const results = transactions.filter((transaction) => {
      const matchesQuery = !query || [transaction.merchant, transaction.category, transaction.description]
        .some((value) => String(value || '').toLocaleLowerCase().includes(query))
      const matchesType = typeFilter === 'ALL' || transactionType(transaction) === typeFilter
      const matchesCategory = categoryFilter === 'ALL' || transaction.category === categoryFilter
      return matchesQuery && matchesType && matchesCategory
    })

    return results.sort((left, right) => {
      const leftDate = transactionDateValue(left)?.getTime() || 0
      const rightDate = transactionDateValue(right)?.getTime() || 0
      const leftAmount = Number(left.amount) || 0
      const rightAmount = Number(right.amount) || 0
      if (sortBy === 'date-oldest') return leftDate - rightDate
      if (sortBy === 'amount-high') return rightAmount - leftAmount
      if (sortBy === 'amount-low') return leftAmount - rightAmount
      return rightDate - leftDate
    })
  }, [transactions, search, typeFilter, categoryFilter, sortBy])

  function closeForm() {
    setEditing(null)
    setFormError('')
    if (searchParams.has('new')) setSearchParams({})
  }

  async function saveTransaction(values) {
    setBusy(true)
    setFormError('')
    try {
      if (editing) {
        await updateTransaction(editing.id, values)
      } else {
        await addTransaction(values)
      }
      closeForm()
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
      await deleteTransaction(deleting.id)
      setDeleting(null)
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  return (
    <>
      <PageHeader
        eyebrow="Your activity"
        title="Transactions"
        description="Search, filter, and manage the transactions saved to your account."
        actions={<Button onClick={() => { setEditing(null); setFormError(''); setSearchParams({ new: '1' }) }}><Plus size={16} /> Add transaction</Button>}
      />

      {loadError && <div className="mb-5"><ErrorState message={loadError} onRetry={refresh} onSignIn={logout} /></div>}
      {actionError && <p className="mb-5 rounded-xl border border-rose-500/20 bg-rose-500/5 p-3 text-sm text-rose-200" role="alert">{actionError}</p>}

      <Panel>
        <div className="mb-5 grid gap-3 lg:grid-cols-[minmax(220px,1fr)_160px_180px_170px]">
          <label className="relative block">
            <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search merchant, category…" className="w-full rounded-xl border border-slate-700 bg-[#0a1117] py-3 pl-10 pr-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400" aria-label="Search transactions" />
          </label>
          <label className="sr-only" htmlFor="type-filter">Filter by type</label>
          <select id="type-filter" value={typeFilter} onChange={(event) => setTypeFilter(event.target.value)} className="rounded-xl border border-slate-700 bg-[#0a1117] px-3 py-3 text-sm text-slate-200 outline-none focus:border-emerald-400">
            <option value="ALL">All types</option>
            <option value="INCOME">Income</option>
            <option value="EXPENSE">Expenses</option>
          </select>
          <label className="sr-only" htmlFor="category-filter">Filter by category</label>
          <select id="category-filter" value={categoryFilter} onChange={(event) => setCategoryFilter(event.target.value)} className="rounded-xl border border-slate-700 bg-[#0a1117] px-3 py-3 text-sm text-slate-200 outline-none focus:border-emerald-400">
            <option value="ALL">All categories</option>
            {categories.map((category) => <option key={category} value={category}>{category}</option>)}
          </select>
          <label className="relative">
            <SlidersHorizontal size={15} className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-500" />
            <select value={sortBy} onChange={(event) => setSortBy(event.target.value)} className="w-full rounded-xl border border-slate-700 bg-[#0a1117] py-3 pl-9 pr-3 text-sm text-slate-200 outline-none focus:border-emerald-400" aria-label="Sort transactions">
              <option value="date-newest">Newest first</option>
              <option value="date-oldest">Oldest first</option>
              <option value="amount-high">Amount: high to low</option>
              <option value="amount-low">Amount: low to high</option>
            </select>
          </label>
        </div>

        {!loadError && <div className="mb-3 flex items-center justify-between text-xs text-slate-500">
          <span>{filtered.length} {filtered.length === 1 ? 'transaction' : 'transactions'}</span>
          {(search || typeFilter !== 'ALL' || categoryFilter !== 'ALL') && (
            <button type="button" onClick={() => { setSearch(''); setTypeFilter('ALL'); setCategoryFilter('ALL') }} className="text-emerald-300 hover:text-emerald-200">Clear filters</button>
          )}
        </div>}
        {loading ? <LoadingState label="Loading transactions…" /> : loadError ? null : (
          <TransactionList
            transactions={filtered}
            formatCurrency={formatCurrency}
            onEdit={(transaction) => { setEditing(transaction); setFormError(''); setSearchParams({}) }}
            onDelete={(transaction) => { setDeleting(transaction); setActionError('') }}
          />
        )}
      </Panel>

      {isFormOpen && (
        <Modal
          title={editing ? 'Edit transaction' : 'Add transaction'}
          description="Changes are saved to your FinWise account."
          onClose={closeForm}
        >
          <TransactionForm
            key={editing?.id || 'new'}
            transaction={editing}
            categories={categories}
            busy={busy}
            error={formError}
            onSubmit={saveTransaction}
            onCancel={closeForm}
          />
        </Modal>
      )}

      {deleting && (
        <Modal title="Delete transaction?" description={`This will permanently remove “${deleting.merchant}” from your account.`} onClose={() => !busy && setDeleting(null)}>
          {actionError && <p className="mb-4 text-sm text-rose-200" role="alert">{actionError}</p>}
          <div className="flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
            <Button variant="secondary" disabled={busy} onClick={() => setDeleting(null)}>Cancel</Button>
            <Button variant="danger" disabled={busy} onClick={confirmDelete}>{busy ? 'Deleting…' : 'Delete transaction'}</Button>
          </div>
        </Modal>
      )}
    </>
  )
}
