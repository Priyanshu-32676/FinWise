export function transactionAmount(transaction) {
  const amount = Number(transaction.amount)
  return Number.isFinite(amount) ? amount : 0
}

export function transactionType(transaction) {
  return String(transaction.transactionType || '').toUpperCase()
}

export function transactionDateValue(transaction) {
  const value = transaction.transactionDate
  if (!value) {
    return null
  }
  const date = new Date(`${String(value).slice(0, 10)}T00:00:00`)
  return Number.isNaN(date.getTime()) ? null : date
}

export function monthKey(value) {
  return String(value || '').slice(0, 7)
}

export function getTotals(transactions) {
  return transactions.reduce(
    (totals, transaction) => {
      const amount = transactionAmount(transaction)
      if (transactionType(transaction) === 'INCOME') {
        totals.income += amount
      } else if (transactionType(transaction) === 'EXPENSE') {
        totals.expenses += amount
      }
      return totals
    },
    { income: 0, expenses: 0 },
  )
}

export function getCategoryTotals(transactions) {
  const totals = new Map()
  transactions.forEach((transaction) => {
    if (transactionType(transaction) !== 'EXPENSE') {
      return
    }
    const category = transaction.category?.trim() || 'Uncategorized'
    totals.set(category, (totals.get(category) || 0) + transactionAmount(transaction))
  })
  return [...totals.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((left, right) => right.value - left.value)
}

export function getMonthlyTotals(transactions, monthCount = 6) {
  const today = new Date()
  const months = Array.from({ length: monthCount }, (_, index) => {
    const date = new Date(today.getFullYear(), today.getMonth() - monthCount + index + 1, 1)
    return {
      key: `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`,
      month: date.toLocaleDateString(undefined, { month: 'short' }),
      income: 0,
      expenses: 0,
    }
  })
  const byMonth = new Map(months.map((month) => [month.key, month]))

  transactions.forEach((transaction) => {
    const month = byMonth.get(monthKey(transaction.transactionDate))
    if (!month) {
      return
    }
    if (transactionType(transaction) === 'INCOME') {
      month.income += transactionAmount(transaction)
    } else if (transactionType(transaction) === 'EXPENSE') {
      month.expenses += transactionAmount(transaction)
    }
  })

  return months
}

export function formatDate(value) {
  const date = transactionDateValue({ transactionDate: value })
  return date ? date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : 'Date unavailable'
}

export function getCurrentMonthKey() {
  const now = new Date()
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`
}

export function getBudgetSpent(budget, transactions) {
  const budgetMonth = monthKey(budget.month)
  const budgetCategory = String(budget.category || '').toLocaleLowerCase()
  return transactions.reduce((total, transaction) => {
    const sameCategory = String(transaction.category || '').toLocaleLowerCase() === budgetCategory
    if (
      sameCategory &&
      monthKey(transaction.transactionDate) === budgetMonth &&
      transactionType(transaction) === 'EXPENSE'
    ) {
      return total + transactionAmount(transaction)
    }
    return total
  }, 0)
}
