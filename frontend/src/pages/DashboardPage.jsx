import { useMemo } from 'react'
import { ArrowDownToLine, ArrowUpFromLine, PiggyBank, Wallet } from 'lucide-react'
import { Link } from 'react-router-dom'
import { CategoryBreakdown } from '../components/charts/CategoryBreakdown'
import { IncomeExpenseChart } from '../components/charts/IncomeExpenseChart'
import { SummaryCard } from '../components/dashboard/SummaryCard'
import { TransactionList } from '../components/transactions/TransactionList'
import { EmptyState, ErrorState, LoadingState } from '../components/ui/Feedback'
import { PageHeader } from '../components/ui/PageHeader'
import { Panel } from '../components/ui/Panel'
import { useAuth } from '../contexts/AuthContext'
import { useTransactions } from '../contexts/TransactionsContext'
import {
  formatDate,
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

export function DashboardPage() {
  const { transactions, loading, error, refresh } = useTransactions()
  const { logout } = useAuth()

  const totals = useMemo(() => getTotals(transactions), [transactions])
  const balance = totals.income - totals.expenses
  const savingsRate = totals.income > 0 ? (balance / totals.income) * 100 : 0
  const categoryData = useMemo(() => getCategoryTotals(transactions), [transactions])
  const monthlyData = useMemo(() => getMonthlyTotals(transactions), [transactions])
  const recent = useMemo(
    () => [...transactions].sort((a, b) => (transactionDateValue(b)?.getTime() || 0) - (transactionDateValue(a)?.getTime() || 0)).slice(0, 5),
    [transactions],
  )

  if (loading) return <LoadingState />
  if (error) return <ErrorState message={error} onRetry={refresh} onSignIn={logout} />

  return (
    <>
      <PageHeader
        eyebrow={new Date().toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}
        title="Your money, at a glance"
        description="A live overview of the transactions recorded in your account."
      />

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <SummaryCard label="Net balance" value={formatCurrency(balance)} detail="Recorded income minus expenses" icon={Wallet} tone="blue" />
        <SummaryCard label="Total income" value={formatCurrency(totals.income)} detail="Across recorded transactions" icon={ArrowDownToLine} tone="emerald" />
        <SummaryCard label="Total expenses" value={formatCurrency(totals.expenses)} detail="Across recorded transactions" icon={ArrowUpFromLine} tone="rose" />
        <SummaryCard label="Savings rate" value={`${savingsRate.toFixed(1)}%`} detail={`${formatCurrency(balance)} net savings`} icon={PiggyBank} tone="violet" />
      </div>

      <div className="mt-5 grid gap-5 xl:grid-cols-[1.55fr_1fr]">
        <IncomeExpenseChart data={monthlyData} formatCurrency={formatCurrency} />
        <CategoryBreakdown data={categoryData} formatCurrency={formatCurrency} description="All recorded expenses" />
      </div>

      <div className="mt-5">
        <Panel
          title="Recent transactions"
          description="The latest activity from your account"
          action={<Link to="/transactions" className="text-sm font-medium text-emerald-300 hover:text-emerald-200">View all</Link>}
        >
          {recent.length ? (
            <TransactionList transactions={recent} formatCurrency={formatCurrency} compact />
          ) : (
            <EmptyState title="Your dashboard is ready" description="Add a transaction to see your balance, trends, and spending categories here." />
          )}
        </Panel>
      </div>
    </>
  )
}
