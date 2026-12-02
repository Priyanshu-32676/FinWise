import {
  ChartNoAxesCombined,
  LayoutDashboard,
  MessageCircle,
  ReceiptText,
  Settings,
  Target,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', icon: LayoutDashboard },
  { to: '/transactions', label: 'Activity', icon: ReceiptText },
  { to: '/budgets', label: 'Budgets', icon: Target },
  { to: '/analytics', label: 'Insights', icon: ChartNoAxesCombined },
  { to: '/assistant', label: 'Assistant', icon: MessageCircle },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function MobileNavigation() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 grid grid-cols-6 border-t border-slate-800 bg-[#0b1117]/95 px-1 pb-[max(env(safe-area-inset-bottom),0.5rem)] pt-2 backdrop-blur-xl lg:hidden" aria-label="Mobile navigation">
      {links.map(({ to, label, icon: Icon }) => (
        <NavLink
          key={to}
          to={to}
          end={to === '/'}
          className={({ isActive }) =>
            `flex min-w-0 flex-col items-center gap-1 rounded-lg py-1.5 text-[10px] font-medium transition ${
              isActive ? 'text-emerald-300' : 'text-slate-500 hover:text-slate-200'
            }`
          }
        >
          <Icon size={19} />
          <span className="truncate">{label}</span>
        </NavLink>
      ))}
    </nav>
  )
}
