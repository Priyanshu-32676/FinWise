export function SummaryCard({ label, value, detail, icon: Icon, tone = 'emerald' }) {
  const tones = {
    emerald: 'bg-emerald-400/10 text-emerald-300 ring-emerald-400/15',
    blue: 'bg-sky-400/10 text-sky-300 ring-sky-400/15',
    rose: 'bg-rose-400/10 text-rose-300 ring-rose-400/15',
    violet: 'bg-violet-400/10 text-violet-300 ring-violet-400/15',
  }

  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/80 p-5 transition hover:border-slate-700">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-medium text-slate-400">{label}</p>
        <span className={`flex h-10 w-10 items-center justify-center rounded-xl ring-1 ${tones[tone]}`}>
          <Icon size={19} />
        </span>
      </div>
      <p className="mt-5 break-words text-2xl font-semibold tracking-tight text-white">{value}</p>
      <p className="mt-2 text-xs text-slate-500">{detail}</p>
    </article>
  )
}
