import { Plus } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import { Button } from '../ui/Button'

const titles = {
  '/': 'Dashboard',
  '/dashboard': 'Dashboard',
  '/transactions': 'Transactions',
  '/budgets': 'Budgets',
  '/analytics': 'Analytics',
  '/assistant': 'AI Assistant',
  '/settings': 'Settings',
}

export function Navbar() {
  const location = useLocation()
  const navigate = useNavigate()
  const title = titles[location.pathname] || 'FinWise'
  const showAdd = location.pathname !== '/settings' && location.pathname !== '/budgets'

  return (
    <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-[#080d12]/85 px-4 py-3 backdrop-blur-xl sm:px-7 lg:px-10">
      <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3">
        <div>
          <p className="text-xs text-slate-500">Personal finance</p>
          <h1 className="mt-0.5 text-base font-semibold text-white sm:text-lg">{title}</h1>
        </div>
        <div className="flex items-center gap-2">
          {showAdd && (
            <Button className="hidden sm:inline-flex" onClick={() => navigate('/transactions?new=1')}>
              <Plus size={16} />
              Add transaction
            </Button>
          )}
          {showAdd && (
            <Button className="sm:hidden !h-10 !w-10 !min-h-10 !p-0" aria-label="Add transaction" onClick={() => navigate('/transactions?new=1')}>
              <Plus size={18} />
            </Button>
          )}
        </div>
      </div>
    </header>
  )
}
