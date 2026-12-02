import { useCallback, useEffect, useMemo, useState } from 'react'
import { Activity, ArrowDownToLine, ArrowUpFromLine, PiggyBank } from 'lucide-react'
import { CategoryBreakdown } from '../components/charts/CategoryBreakdown'
import { IncomeExpenseChart } from '../components/charts/IncomeExpenseChart'
import { SummaryCard } from '../components/dashboard/SummaryCard'
import { ErrorState, LoadingState } from '../components/ui/Feedback'
import { PageHeader } from '../components/ui/PageHeader'
import { Panel } from '../components/ui/Panel'
import { useAuth } from '../contexts/AuthContext'
import { useTransactions } from '../contexts/TransactionsContext'
import { insightsService } from '../services/api/insightsService'
import { getApiErrorMessage } from '../services/api/client'
import {
  getCategoryTotals,
  getMonthlyTotals,
  getTotals,
  transactionDateValue,
} from '../utils/finance'

const formatCurrency = (amount) => new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 2,
}).format(Number(amount) || 0)

const healthLabels = {
  HEALTHY: { label: 'Healthy', tone: 'text-emerald-300 bg-emerald-400/10' },
  MODERATE: { label: 'Moderate', tone: 'text-amber-200 bg-amber-300/10' },
  NEEDS_ATTENTION: { label: 'Needs attention', tone: 'text-rose-200 bg-rose-400/10' },
  NO_INCOME_DATA: { label: 'No income data', tone: 'text-slate-300 bg-slate-700/70' },
}

function getPeriodStart(period) {
  if (period === 'all') return null
  const start = new Date()
  start.setDate(start.getDate() - Number(period))
  start.setHours(0, 0, 0, 0)
  return start
}

export function AnalyticsPage() {
  const { transactions, loading: transactionsLoading, error: transactionsError, refresh } = useTransactions()
  const { logout } = useAuth()
  const [period, setPeriod] = useState('90')
  const [insights, setInsights] = useState(null)
  const [insightsLoading, setInsightsLoading] = useState(true)
  const [insightsError, setInsightsError] = useState('')

  const loadInsights = useCallback(async () => {
    setInsightsLoading(true)
    setInsightsError('')
    try {
      setInsights(await insightsService.getSummary())
    } catch (requestError) {
      setInsightsError(getApiErrorMessage(requestError))
    } finally {
      setInsightsLoading(false)
    }
  }, [])

  useEffect(() => {
    loadInsights()
  }, [loadInsights])

  const filteredTransactions = useMemo(() => {
    const start = getPeriodStart(period)
    if (!start) return transactions
    return transactions.filter((transaction) => {
      const date = transactionDateValue(transaction)
      return date && date >= start
    })
  }, [transactions, period])

  const totals = useMemo(() => getTotals(filteredTransactions), [filteredTransactions])
  const monthlyData = useMemo(() => getMonthlyTotals(filteredTransactions), [filteredTransactions])
  const categoryData = useMemo(() => getCategoryTotals(filteredTransactions), [filteredTransactions])
  const savingsRate = totals.income > 0 ? ((totals.income - totals.expenses) / totals.income) * 100 : 0
  const averageExpense = useMemo(() => {
    const expenses = filteredTransactions.filter((transaction) => String(transaction.transactionType).toUpperCase() === 'EXPENSE')
    return expenses.length ? totals.expenses / expenses.length : 0
  }, [filteredTransactions, totals.expenses])
  const health = healthLabels[insights?.financialHealth] || healthLabels.NO_INCOME_DATA

  if (transactionsLoading && insightsLoading) return <LoadingState label="Preparing your analytics…" />
  if (transactionsError) return <ErrorState message={transactionsError} onRetry={refresh} onSignIn={logout} />

  return (
    <>
      <PageHeader
        eyebrow="Patterns over time"
        title="Analytics"
        description="Understand your income, spending, and saving patterns from real account activity."
        actions={
          <label className="sr-only" htmlFor="analytics-period">Analytics period</label>
        }
      />

      <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <div>
          <p className="text-sm font-medium text-white">Reporting period</p>
          <p className="mt-1 text-xs text-slate-500">Based on transaction dates</p>
        </div>
        <select id="analytics-period" value={period} onChange={(event) => setPeriod(event.target.value)} className="rounded-xl border border-slate-700 bg-[#0a1117] px-3 py-2.5 text-sm text-slate-200 outline-none focus:border-emerald-400">
          <option value="30">Last 30 days</option>
          <option value="90">Last 90 days</option>
          <option value="365">Last 12 months</option>
          <option value="all">All time</option>
        </select>
      </div>

      {insightsError && <div className="mb-5"><ErrorState message={insightsError} onRetry={loadInsights} onSignIn={logout} /></div>}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Income" value={formatCurrency(totals.income)} detail="Selected period" icon={ArrowDownToLine} tone="emerald" />
        <SummaryCard label="Expenses" value={formatCurrency(totals.expenses)} detail="Selected period" icon={ArrowUpFromLine} tone="rose" />
        <SummaryCard label="Savings rate" value={`${savingsRate.toFixed(1)}%`} detail="Net income as a share of income" icon={PiggyBank} tone="violet" />
        <SummaryCard label="Average expense" value={formatCurrency(averageExpense)} detail={`${filteredTransactions.filter((transaction) => String(transaction.transactionType).toUpperCase() === 'EXPENSE').length} recorded expenses`} icon={Activity} tone="blue" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <IncomeExpenseChart data={monthlyData} formatCurrency={formatCurrency} title="Cash flow trend" description="Monthly income and expense totals from your transactions" />
        <CategoryBreakdown data={categoryData} formatCurrency={formatCurrency} title="Expense mix" description="Categories in the selected period" />
      </div>

      <Panel title="Financial health" description="Summary provided by your FinWise insights API" className="mt-5">
        {insightsLoading ? (
          <LoadingState label="Loading account insights…" />
        ) : insights ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-xl border border-slate-800 bg-[#0a1117] p-4">
              <p className="text-xs text-slate-500">Health status</p>
              <span className={`mt-3 inline-flex rounded-full px-3 py-1.5 text-sm font-medium ${health.tone}`}>{health.label}</span>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0a1117] p-4">
              <p className="text-xs text-slate-500">Savings rate · all time</p>
              <p className="mt-3 text-lg font-semibold text-white">{Number(insights.savingsRate || 0).toFixed(1)}%</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0a1117] p-4">
              <p className="text-xs text-slate-500">Top spending category</p>
              <p className="mt-3 truncate text-lg font-semibold text-white">{insights.topSpendingCategory || 'No data'}</p>
            </div>
            <div className="rounded-xl border border-slate-800 bg-[#0a1117] p-4">
              <p className="text-xs text-slate-500">Net savings · all time</p>
              <p className="mt-3 text-lg font-semibold text-white">{formatCurrency(insights.netSavings)}</p>
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-400">Insights aren’t available right now.</p>
        )}
      </Panel>
    </>
  )
}
