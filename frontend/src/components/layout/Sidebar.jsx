import {
  ChartNoAxesCombined,
  MessageCircle,
  LayoutDashboard,
  LogOut,
  ReceiptText,
  Settings,
  Target,
  Wallet,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

const links = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
  { to: '/budgets', label: 'Budgets', icon: Target },
  { to: '/analytics', label: 'Analytics', icon: ChartNoAxesCombined },
  { to: '/assistant', label: 'AI Assistant', icon: MessageCircle },
]

function Brand() {
  return (
    <NavLink to="/" className="flex items-center gap-3">
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-400 text-slate-950">
        <Wallet size={21} strokeWidth={2.5} />
      </span>
      <span className="text-xl font-bold tracking-tight text-white">
        Fin<span className="text-emerald-400">Wise</span>
      </span>
    </NavLink>
  )
}

export function Sidebar() {
  const { user, logout } = useAuth()

  return (
    <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-slate-800/80 bg-[#0b1117] px-5 py-6 lg:flex">
      <Brand />
      <p className="mb-3 mt-10 px-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500">Workspace</p>
      <nav className="space-y-1.5" aria-label="Main navigation">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/'}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm font-medium transition ${
                isActive
                  ? 'border border-emerald-400/15 bg-emerald-400/10 text-emerald-300'
                  : 'border border-transparent text-slate-400 hover:bg-slate-800/80 hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="mt-auto border-t border-slate-800 pt-5">
        <NavLink
          to="/settings"
          className={({ isActive }) =>
            `mb-4 flex items-center gap-3 rounded-xl px-3.5 py-3 text-sm transition ${
              isActive ? 'bg-slate-800 text-white' : 'text-slate-400 hover:bg-slate-800/80 hover:text-white'
            }`
          }
        >
          <Settings size={18} />
          Settings
        </NavLink>
        <div className="flex items-center gap-3 rounded-xl bg-slate-900/80 p-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-slate-800 text-emerald-300">
            {(user?.fullName || user?.email || 'F').slice(0, 1).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-white">{user?.fullName || user?.email}</p>
            <p className="truncate text-xs text-slate-500">{user?.email}</p>
          </div>
          <button
            type="button"
            onClick={logout}
            aria-label="Sign out"
            title="Sign out"
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-800 hover:text-rose-300"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </aside>
  )
}
