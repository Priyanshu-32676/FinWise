import { AlertCircle, LoaderCircle, RefreshCw, Wallet } from 'lucide-react'
import { Button } from './Button'

export function LoadingState({ label = 'Loading your financial data…' }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-center text-sm text-slate-400" role="status">
      <LoaderCircle className="animate-spin text-emerald-400" size={25} />
      <span>{label}</span>
    </div>
  )
}

export function ErrorState({ message, onRetry, onSignIn }) {
  return (
    <div className="flex flex-col items-start gap-3 rounded-2xl border border-rose-500/20 bg-rose-500/5 p-5 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <AlertCircle className="mt-0.5 shrink-0 text-rose-300" size={19} />
        <div>
          <p className="font-medium text-rose-100">Couldn’t load your data</p>
          <p className="mt-1 text-sm text-rose-200/70">{message}</p>
        </div>
      </div>
      <div className="flex gap-2 pl-8 sm:pl-0">
        {onRetry && <Button variant="secondary" onClick={onRetry}><RefreshCw size={15} /> Try again</Button>}
        {onSignIn && <Button variant="secondary" onClick={onSignIn}>Sign in</Button>}
      </div>
    </div>
  )
}

export function EmptyState({ title, description, action }) {
  return (
    <div className="flex min-h-56 flex-col items-center justify-center px-5 py-10 text-center">
      <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-slate-700 bg-slate-800/70 text-emerald-300">
        <Wallet size={21} />
      </div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="mt-2 max-w-md text-sm leading-6 text-slate-400">{description}</p>
      {action && <div className="mt-5">{action}</div>}
    </div>
  )
}
