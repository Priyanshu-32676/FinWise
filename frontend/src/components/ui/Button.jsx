export function Button({ children, variant = 'primary', className = '', ...props }) {
  const styles = {
    primary: 'bg-emerald-400 text-slate-950 hover:bg-emerald-300 disabled:bg-emerald-900 disabled:text-slate-500',
    secondary: 'border border-slate-700 bg-slate-900 text-slate-200 hover:border-slate-600 hover:bg-slate-800 disabled:text-slate-600',
    danger: 'border border-rose-500/25 bg-rose-500/10 text-rose-300 hover:bg-rose-500/20 disabled:text-rose-900',
    ghost: 'text-slate-400 hover:bg-slate-800 hover:text-white disabled:text-slate-700',
  }

  return (
    <button
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 ${styles[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  )
}
