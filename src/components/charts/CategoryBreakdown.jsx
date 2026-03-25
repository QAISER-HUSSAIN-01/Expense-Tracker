import { formatCurrency } from '../../utils/currency';

const categoryColors = [
  'bg-brand-400',
  'bg-accent-400',
  'bg-sky-400',
  'bg-rose-400',
  'bg-emerald-300',
  'bg-cyan-300',
];

function CategoryBreakdown({ data }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);

  if (!data.length) {
    return (
      <article className="glass-panel p-5 shadow-soft">
        <div className="mb-6">
          <p className="text-sm text-slate-400">Top categories</p>
          <h2 className="mt-1 text-xl font-bold text-white">
            Where your money goes
          </h2>
        </div>
        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/60 p-8 text-center">
          <p className="text-sm font-medium text-slate-200">
            Add your first expense to unlock category insights.
          </p>
          <p className="mt-2 text-sm text-slate-500">
            Food, transport, and shopping trends will appear here.
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="glass-panel p-5 shadow-soft">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm text-slate-400">Top categories</p>
          <h2 className="mt-1 text-xl font-bold text-white">
            Where your money goes
          </h2>
        </div>
        <span className="chip">{data.length} categories</span>
      </div>

      <div className="space-y-4">
        {data.map((item, index) => {
          const percentage = total ? Math.round((item.value / total) * 100) : 0;

          return (
            <div key={item.name} className="space-y-2">
              <div className="flex items-center justify-between gap-3 text-sm">
                <div className="flex items-center gap-3">
                  <span
                    className={`h-3 w-3 rounded-full ${
                      categoryColors[index % categoryColors.length]
                    }`}
                  />
                  <span className="font-medium text-slate-200">{item.name}</span>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-white">{formatCurrency(item.value)}</p>
                  <p className="text-xs text-slate-500">{percentage}%</p>
                </div>
              </div>
              <div className="h-2 rounded-full bg-slate-800">
                <div
                  className={`h-full rounded-full ${
                    categoryColors[index % categoryColors.length]
                  }`}
                  style={{ width: `${percentage}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </article>
  );
}

export default CategoryBreakdown;
