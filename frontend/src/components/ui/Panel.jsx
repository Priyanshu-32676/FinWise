export function Panel({ title, description, action, children, className = '' }) {
  return (
    <section className={`rounded-2xl border border-slate-800/90 bg-slate-900/80 p-5 shadow-[0_16px_50px_-36px_rgba(0,0,0,0.8)] sm:p-6 ${className}`}>
      {(title || action) && (
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            {title && <h2 className="text-base font-semibold text-white">{title}</h2>}
            {description && <p className="mt-1 text-sm text-slate-400">{description}</p>}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  )
}
