import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';

function ExpenseItem({ item, onDelete }) {
  const isIncome = item.type === 'income';

  return (
    <article className="glass-panel p-4 shadow-soft transition-transform duration-200 hover:-translate-y-0.5">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div
            className={`rounded-2xl px-3 py-2 text-xs font-semibold ${
              isIncome
                ? 'bg-brand-500/15 text-brand-200'
                : 'bg-rose-500/15 text-rose-200'
            }`}
          >
            {item.type}
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-semibold text-white">{item.title}</h3>
              <span className="chip">{item.category}</span>
            </div>
            <p className="text-sm text-slate-400">{item.note || 'No note added'}</p>
            <p className="text-xs text-slate-500">{formatDate(item.date)}</p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 sm:justify-end">
          <div className="text-right">
            <p
              className={`text-lg font-bold ${
                isIncome ? 'text-brand-300' : 'text-rose-300'
              }`}
            >
              {isIncome ? '+' : '-'}
              {formatCurrency(item.amount)}
            </p>
          </div>

          <button
            type="button"
            onClick={() => onDelete(item.id)}
            className="rounded-2xl border border-white/10 bg-white/5 p-3 text-slate-400 transition hover:border-rose-400/40 hover:text-rose-200"
            aria-label={`Delete ${item.title}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
      </div>
    </article>
  );
}

export default ExpenseItem;
