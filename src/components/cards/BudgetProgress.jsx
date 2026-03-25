import { useEffect, useState } from 'react';
import { formatCurrency } from '../../utils/currency';

function BudgetProgress({ spent, budget, remaining, onBudgetChange }) {
  const [budgetInput, setBudgetInput] = useState(String(budget));

  useEffect(() => {
    setBudgetInput(String(budget));
  }, [budget]);

  const progress = budget > 0 ? Math.min(100, Math.round((spent / budget) * 100)) : 0;
  const remainingLabel =
    remaining >= 0
      ? `${formatCurrency(remaining)} left`
      : `${formatCurrency(Math.abs(remaining))} over budget`;

  const handleSaveBudget = () => {
    const numericBudget = Number(budgetInput);

    if (!numericBudget || numericBudget < 0) {
      return;
    }

    onBudgetChange(numericBudget);
  };

  return (
    <article className="glass-panel p-5 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Monthly budget</p>
          <h2 className="mt-1 text-xl font-bold text-white">
            {formatCurrency(spent)} / {formatCurrency(budget)}
          </h2>
        </div>
        <span className="chip">{progress}% used</span>
      </div>

      <div className="h-3 overflow-hidden rounded-full bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-400 via-brand-500 to-accent-400 transition-all"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
            Status
          </p>
          <p className="mt-2 text-sm font-medium text-slate-200">
            {remainingLabel}
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-slate-900/70 p-4">
          <p className="text-xs uppercase tracking-[0.24em] text-slate-500">
            Guidance
          </p>
          <p className="mt-2 text-sm font-medium text-slate-200">
            Keep food, shopping, and entertainment under review this week.
          </p>
        </div>
      </div>

      <div className="mt-4 rounded-xl border border-white/10 bg-slate-900/70 p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
          <label className="flex-1 space-y-2">
            <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
              Set monthly budget
            </span>
            <input
              className="field-input"
              type="number"
              min="0"
              step="1"
              value={budgetInput}
              onChange={(event) => setBudgetInput(event.target.value)}
              placeholder="Enter monthly budget in PKR"
            />
          </label>
          <button
            type="button"
            onClick={handleSaveBudget}
            className="rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-3 text-sm font-semibold text-white shadow-glow transition hover:-translate-y-0.5"
          >
            Update budget
          </button>
        </div>
      </div>
    </article>
  );
}

export default BudgetProgress;
