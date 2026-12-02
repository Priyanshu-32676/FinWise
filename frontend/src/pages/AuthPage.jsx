import { useState } from 'react'
import { ArrowRight, ShieldCheck, Wallet } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { getApiErrorMessage } from '../services/api/client'
import { Button } from '../components/ui/Button'

export function AuthPage() {
  const { login, register, logoutNotice } = useAuth()
  const location = useLocation()
  const navigate = useNavigate()
  const isRegister = location.pathname === '/register'
  const [values, setValues] = useState({ fullName: '', email: '', password: '' })
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  function update(field, value) {
    setValues((current) => ({ ...current, [field]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')
    setMessage('')
    setBusy(true)
    try {
      if (isRegister) {
        await register(values)
        navigate('/login', { replace: true })
        setValues((current) => ({ ...current, password: '' }))
        setMessage('Account created. Sign in with your new credentials.')
      } else {
        await login({ email: values.email, password: values.password })
      }
    } catch (requestError) {
      setError(getApiErrorMessage(requestError))
    } finally {
      setBusy(false)
    }
  }

  const inputClass = 'mt-1.5 w-full rounded-xl border border-slate-700 bg-[#0a1117] px-4 py-3 text-sm text-white outline-none placeholder:text-slate-600 focus:border-emerald-400'

  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-10">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-800 bg-slate-900/80 shadow-2xl lg:grid-cols-[1fr_0.85fr]">
        <section className="relative hidden min-h-[570px] flex-col justify-between overflow-hidden bg-[#0d1b19] p-10 lg:flex">
          <div className="absolute -right-24 -top-20 h-80 w-80 rounded-full bg-emerald-400/10 blur-3xl" />
          <div className="relative flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-400 text-slate-950"><Wallet size={23} /></span>
            <Link to="/" className="text-xl font-bold text-white">Fin<span className="text-emerald-400">Wise</span></Link>
          </div>
          <div className="relative max-w-md">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-300">Money, in perspective</p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white">A calmer way to understand your finances.</h1>
            <p className="mt-5 leading-7 text-slate-400">Bring your transactions and budgets into one clear, personal view. Your dashboard is built from the records in your FinWise account.</p>
          </div>
          <p className="relative text-xs text-slate-500">Secure session · Data loaded from your account</p>
        </section>

        <section className="flex items-center justify-center p-6 sm:p-10">
          <div className="w-full max-w-sm">
            <div className="mb-8 flex items-center gap-3 lg:hidden">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-slate-950"><Wallet size={21} /></span>
              <Link to="/" className="text-xl font-bold text-white">Fin<span className="text-emerald-400">Wise</span></Link>
            </div>
            <div className="mb-7">
              <span className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-slate-700 bg-slate-800 text-emerald-300"><ShieldCheck size={19} /></span>
              <h2 className="text-2xl font-semibold text-white">{isRegister ? 'Create your account' : 'Welcome back'}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-400">
                {isRegister ? 'Create an account to start using your finance dashboard.' : 'Sign in to securely view your financial activity.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {isRegister && (
                <label className="block text-xs font-medium text-slate-300">
                  Full name
                  <input className={inputClass} value={values.fullName} onChange={(event) => update('fullName', event.target.value)} autoComplete="name" maxLength={100} required />
                </label>
              )}
              <label className="block text-xs font-medium text-slate-300">
                Email address
                <input className={inputClass} type="email" value={values.email} onChange={(event) => update('email', event.target.value)} autoComplete="email" required />
              </label>
              <label className="block text-xs font-medium text-slate-300">
                Password
                <input className={inputClass} type="password" value={values.password} onChange={(event) => update('password', event.target.value)} autoComplete={isRegister ? 'new-password' : 'current-password'} minLength={8} required />
              </label>
              {logoutNotice && <p className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2.5 text-sm text-emerald-100" role="status">{logoutNotice}</p>}
              {message && <p className="rounded-xl border border-emerald-400/20 bg-emerald-400/5 px-3 py-2.5 text-sm text-emerald-200" role="status">{message}</p>}
              {error && <p className="rounded-xl border border-rose-400/20 bg-rose-400/5 px-3 py-2.5 text-sm text-rose-200" role="alert">{error}</p>}
              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? 'Please wait…' : isRegister ? 'Create account' : 'Sign in'}
                {!busy && <ArrowRight size={16} />}
              </Button>
            </form>

            <p className="mt-6 text-center text-sm text-slate-500">
              {isRegister ? 'Already have an account?' : 'New to FinWise?'}{' '}
              <button
                type="button"
                onClick={() => navigate(isRegister ? '/login' : '/register')}
                className="font-medium text-emerald-300 hover:text-emerald-200"
              >
                {isRegister ? 'Sign in' : 'Create an account'}
              </button>
            </p>
          </div>
        </section>
      </div>
    </main>
  )
}
