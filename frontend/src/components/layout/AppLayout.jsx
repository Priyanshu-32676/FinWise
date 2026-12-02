import { Outlet } from 'react-router-dom'
import { X } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'
import { MobileNavigation } from './MobileNavigation'
import { Navbar } from './Navbar'
import { Sidebar } from './Sidebar'

export function AppLayout({ children }) {
  const { logoutError, clearLogoutError } = useAuth()

  return (
    <div className="min-h-screen">
      <Sidebar />
      <div className="min-h-screen lg:pl-64">
        <Navbar />
        <main className="mx-auto max-w-[1500px] px-4 pb-28 pt-6 sm:px-7 sm:pt-8 lg:px-10 lg:pb-10">
          {logoutError && (
            <div className="mb-5 flex items-start justify-between gap-4 rounded-xl border border-rose-400/20 bg-rose-400/5 px-4 py-3 text-sm text-rose-200" role="alert">
              <span>{logoutError}</span>
              <button type="button" onClick={clearLogoutError} aria-label="Dismiss logout error" className="shrink-0 rounded-md p-1 text-rose-200/70 hover:bg-rose-400/10 hover:text-rose-100">
                <X size={16} />
              </button>
            </div>
          )}
          {children || <Outlet />}
        </main>
      </div>
      <MobileNavigation />
    </div>
  )
}
