import { useEffect, useMemo, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { formatCurrency } from '../../utils/currency';
import { formatDate } from '../../utils/date';
import Modal from '../ui/Modal';

function ExpenseList({ items, onDelete }) {
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [pendingDelete, setPendingDelete] = useState(null);

  useEffect(() => {
    setPage(1);
  }, [items, pageSize]);

  const totalPages = Math.max(1, Math.ceil(items.length / pageSize));
  const currentPage = Math.min(page, totalPages);

  const paginatedItems = useMemo(() => {
    const startIndex = (currentPage - 1) * pageSize;
    return items.slice(startIndex, startIndex + pageSize);
  }, [currentPage, items, pageSize]);

  const handleDelete = (id, title) => {
    setPendingDelete({ id, title });
  };

  if (!items.length) {
    return (
      <article className="glass-panel p-8 text-center shadow-soft">
        <h3 className="text-lg font-semibold text-white">No transactions found</h3>
        <p className="mt-2 text-sm text-slate-400">
          Try a different filter or add a new transaction above.
        </p>
      </article>
    );
  }

  return (
    <article className="glass-panel overflow-hidden shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-white/10">
          <thead className="bg-white/5">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Title
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Category
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Type
              </th>
              <th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Date
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Amount
              </th>
              <th className="px-4 py-3 text-right text-xs font-semibold uppercase tracking-[0.22em] text-slate-500">
                Action
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/10">
            {paginatedItems.map((item) => {
              const isIncome = item.type === 'income';

              return (
                <tr
                  key={item.id}
                  className="transition hover:bg-white/[0.03]"
                >
                  <td className="px-4 py-4 align-top">
                    <div className="space-y-1">
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="max-w-xs text-sm text-slate-400">
                        {item.note || 'No note added'}
                      </p>
                    </div>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-200">
                    {item.category}
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                        isIncome
                          ? 'bg-brand-500/15 text-brand-200'
                          : 'bg-rose-500/15 text-rose-200'
                      }`}
                    >
                      {item.type}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-sm text-slate-300">
                    {formatDate(item.date)}
                  </td>
                  <td
                    className={`px-4 py-4 text-right text-sm font-bold ${
                      isIncome ? 'text-brand-300' : 'text-rose-300'
                    }`}
                  >
                    {isIncome ? '+' : '-'}
                    {formatCurrency(item.amount)}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id, item.title)}
                      className="inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-sm font-medium text-slate-300 transition hover:border-rose-400/40 hover:text-rose-200"
                    >
                      <Trash2 className="mr-2 h-4 w-4" />
                      Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="flex flex-col gap-4 border-t border-white/10 px-4 py-4 md:flex-row md:items-center md:justify-between">
        <div className="flex flex-wrap items-center gap-3">
          <span className="text-sm text-slate-400">
            Rows per page
          </span>
          <select
            className="field-input max-w-[96px] py-2"
            value={pageSize}
            onChange={(event) => setPageSize(Number(event.target.value))}
          >
            {[10, 50, 100, 200].map((size) => (
              <option key={size} value={size}>
                {size}
              </option>
            ))}
          </select>
          <span className="text-sm text-slate-500">
            Page {currentPage} of {totalPages}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 self-start md:self-auto">
          <button
            type="button"
            onClick={() => setPage((currentValue) => Math.max(1, currentValue - 1))}
            disabled={currentPage === 1}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, index) => index + 1)
            .slice(
              Math.max(0, currentPage - 3),
              Math.max(0, currentPage - 3) + 5,
            )
            .map((pageNumber) => (
              <button
                key={pageNumber}
                type="button"
                onClick={() => setPage(pageNumber)}
                className={`min-w-10 rounded-xl px-3 py-2 text-sm font-semibold transition ${
                  currentPage === pageNumber
                    ? 'bg-gradient-to-r from-brand-500 to-accent-500 text-white shadow-glow'
                    : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                {pageNumber}
              </button>
            ))}
          <button
            type="button"
            onClick={() =>
              setPage((currentValue) => Math.min(totalPages, currentValue + 1))
            }
            disabled={currentPage === totalPages}
            className="rounded-xl border border-white/10 bg-white/5 px-3.5 py-2 text-sm font-medium text-slate-300 transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </div>
      </div>

      <Modal
        isOpen={Boolean(pendingDelete)}
        onClose={() => setPendingDelete(null)}
        title="Delete transaction"
      >
        <div className="p-5">
          <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
            <p className="text-base font-semibold text-white">
              Remove {pendingDelete?.title}?
            </p>
            <p className="mt-2 text-sm text-slate-400">
              This transaction will be deleted permanently from your tracker.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setPendingDelete(null)}
                className="rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-slate-300 transition hover:bg-white/10"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onDelete(pendingDelete.id);
                  setPendingDelete(null);
                }}
                className="rounded-xl bg-rose-500 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-400"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      </Modal>
    </article>
  );
}

export default ExpenseList;
