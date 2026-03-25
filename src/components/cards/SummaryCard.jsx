function getToneClasses(tone) {
  if (tone === 'income') {
    return 'from-brand-500/20 to-brand-500/5 text-brand-100';
  }

  if (tone === 'expense') {
    return 'from-rose-500/20 to-rose-500/5 text-rose-100';
  }

  if (tone === 'accent') {
    return 'from-accent-500/20 to-accent-500/5 text-amber-50';
  }

  return 'from-sky-500/20 to-sky-500/5 text-sky-100';
}

function SummaryCard({ title, value, note, icon: Icon, tone }) {
  return (
    <article
      className={`glass-panel bg-gradient-to-br p-5 shadow-soft ${getToneClasses(
        tone,
      )}`}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-2">
          <p className="text-sm text-slate-300">{title}</p>
          <h2 className="text-2xl font-bold text-white">{value}</h2>
          <p className="text-sm text-slate-400">{note}</p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/10 p-3">
          <Icon className="h-5 w-5" />
        </div>
      </div>
    </article>
  );
}

export default SummaryCard;
