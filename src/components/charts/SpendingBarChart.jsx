import { useEffect, useMemo, useState } from 'react';
import { formatCurrency } from '../../utils/currency';

function SpendingBarChart({ data, years }) {
  const [range, setRange] = useState('6months');
  const [selectedYear, setSelectedYear] = useState(years[0] ?? 'all');

  useEffect(() => {
    if (years.length && !years.includes(selectedYear)) {
      setSelectedYear(years[0]);
    }
  }, [selectedYear, years]);

  const visibleData = useMemo(() => {
    if (!data.length) {
      return [];
    }

    if (range === 'year') {
      return data.filter((item) => item.year === selectedYear);
    }

    const count = range === '12months' ? 12 : 6;
    return data.slice(-count).filter((item) => item.value > 0);
  }, [data, range, selectedYear]);

  const max = Math.max(...visibleData.map((item) => item.value), 1);
  const barWidthClass =
    visibleData.length <= 1
      ? 'max-w-[96px]'
      : visibleData.length === 2
        ? 'max-w-[88px]'
        : 'max-w-none';

  return (
    <article className="glass-panel p-5 shadow-soft">
      <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-sm text-slate-400">Expense trend</p>
          <h2 className="mt-1 text-xl font-bold text-white">
            Monthly spending snapshot
          </h2>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row">
          <select
            className="field-input min-w-[160px]"
            value={range}
            onChange={(event) => setRange(event.target.value)}
          >
            <option value="6months">Last 6 months</option>
            <option value="12months">Last 12 months</option>
            <option value="year">By year</option>
          </select>
          {range === 'year' && (
            <select
              className="field-input min-w-[120px]"
              value={selectedYear}
              onChange={(event) => setSelectedYear(event.target.value)}
            >
              {years.map((year) => (
                <option key={year} value={year}>
                  {year}
                </option>
              ))}
            </select>
          )}
        </div>
      </div>

      {!visibleData.length ? (
        <div className="rounded-2xl border border-dashed border-white/10 bg-slate-900/70 p-8 text-center">
          <p className="text-sm font-medium text-slate-200">
            No chart data available for the selected range.
          </p>
        </div>
      ) : (
        <div
          className={`flex h-64 items-end gap-3 rounded-2xl border border-white/10 bg-slate-900/70 p-4 ${
            visibleData.length <= 2 ? 'justify-center' : 'justify-between'
          }`}
        >
          {visibleData.map((item) => (
            <div
              key={item.key}
              className={`flex h-full w-full flex-col items-center justify-end gap-3 ${barWidthClass} ${
                visibleData.length > 2 ? 'flex-1' : ''
              }`}
            >
              <div className="flex h-full w-full items-end">
                <div
                  className="mx-auto w-full rounded-t-xl bg-gradient-to-t from-brand-500 via-brand-400 to-accent-400"
                  style={{
                    height: `${Math.max(18, Math.round((item.value / max) * 100))}%`,
                  }}
                  title={formatCurrency(item.value)}
                />
              </div>
              <div className="space-y-1 text-center">
                <p className="text-xs font-semibold text-slate-200">{item.label}</p>
                <p className="text-[11px] text-slate-500">
                  {formatCurrency(item.value)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </article>
  );
}

export default SpendingBarChart;
