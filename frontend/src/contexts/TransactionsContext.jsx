import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react'
import { transactionService } from '../services/api/transactionService'
import { getApiErrorMessage } from '../services/api/client'

const TransactionsContext = createContext(null)

export function TransactionsProvider({ children }) {
  const [transactions, setTransactions] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const results = await transactionService.list()
      setTransactions(results)
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    refresh()
  }, [refresh])

  const addTransaction = useCallback(async (transaction) => {
    const created = await transactionService.create(transaction)
    setTransactions((current) => [created, ...current])
    return created
  }, [])

  const updateTransaction = useCallback(async (id, transaction) => {
    const updated = await transactionService.update(id, transaction)
    setTransactions((current) =>
      current.map((item) => (item.id === id ? updated : item)),
    )
    return updated
  }, [])

  const deleteTransaction = useCallback(async (id) => {
    await transactionService.remove(id)
    setTransactions((current) => current.filter((item) => item.id !== id))
  }, [])

  const value = useMemo(
    () => ({
      transactions,
      loading,
      error,
      refresh,
      addTransaction,
      updateTransaction,
      deleteTransaction,
    }),
    [transactions, loading, error, refresh, addTransaction, updateTransaction, deleteTransaction],
  )

  return <TransactionsContext.Provider value={value}>{children}</TransactionsContext.Provider>
}

export function useTransactions() {
  const context = useContext(TransactionsContext)
  if (!context) {
    throw new Error('useTransactions must be used within TransactionsProvider.')
  }
  return context
}
