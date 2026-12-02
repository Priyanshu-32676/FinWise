import { LogOut, ShieldCheck, UserRound, Wifi } from 'lucide-react'
import { useAuth } from '../contexts/AuthContext'
import { Button } from '../components/ui/Button'
import { PageHeader } from '../components/ui/PageHeader'
import { Panel } from '../components/ui/Panel'

export function SettingsPage() {
  const { user, logout } = useAuth()
  const apiBase = import.meta.env.VITE_API_BASE_URL || '/api (proxied to the backend in development)'

  return (
    <>
      <PageHeader
        eyebrow="Your account"
        title="Settings"
        description="Review your account and connection details."
      />

      <div className="grid gap-5 xl:grid-cols-[1.2fr_0.8fr]">
        <Panel title="Profile" description="Identity details returned by your FinWise account">
          <div className="flex items-center gap-4 rounded-2xl border border-slate-800 bg-[#0a1117] p-4">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-400/10 text-emerald-300"><UserRound size={22} /></span>
            <div className="min-w-0">
              <p className="truncate font-medium text-white">{user?.fullName || 'FinWise account'}</p>
              <p className="mt-1 truncate text-sm text-slate-400">{user?.email}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800 pt-4">
            <div>
              <p className="text-sm font-medium text-white">Session security</p>
              <p className="mt-1 text-xs text-slate-500">Authenticated with your backend session.</p>
            </div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/15 bg-emerald-400/5 px-3 py-1.5 text-xs text-emerald-200"><ShieldCheck size={14} /> Signed in</span>
          </div>
        </Panel>

        <Panel title="Connection" description="Frontend API configuration">
          <div className="rounded-2xl border border-slate-800 bg-[#0a1117] p-4">
            <div className="flex items-center gap-2 text-sm font-medium text-white"><Wifi size={16} className="text-emerald-300" /> API base path</div>
            <p className="mt-2 break-all font-mono text-xs text-slate-400">{apiBase}</p>
            <p className="mt-3 text-xs leading-5 text-slate-500">In development, Vite forwards /api requests to the Spring Boot service. Set VITE_API_BASE_URL when deploying to another origin.</p>
          </div>
        </Panel>
      </div>

      <Panel title="Session" description="End your FinWise session on this device" className="mt-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-6 text-slate-400">Signing out clears this browser’s saved account profile and invalidates your backend session.</p>
          <Button variant="secondary" onClick={logout}><LogOut size={16} /> Sign out</Button>
        </div>
      </Panel>
    </>
  )
}
