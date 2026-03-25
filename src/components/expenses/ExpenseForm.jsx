import { useState } from 'react';

const initialForm = {
  title: '',
  amount: '',
  type: 'expense',
  category: 'Food',
  date: new Date().toISOString().slice(0, 10),
  note: '',
};

function ExpenseForm({ onSubmit, categories, showHeader = true, embedded = false }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => {
      if (name === 'type') {
        return {
          ...current,
          type: value,
          category: value === 'income' ? 'Salary' : 'Food',
        };
      }

      return { ...current, [name]: value };
    });
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.title.trim() || !form.amount) {
      return;
    }

    onSubmit({
      ...form,
      title: form.title.trim(),
      note: form.note.trim(),
    });

    setForm((current) => ({
      ...initialForm,
      type: current.type,
      category: current.type === 'income' ? 'Salary' : 'Food',
      date: new Date().toISOString().slice(0, 10),
    }));
  };

  return (
    <article className={embedded ? 'p-5' : 'glass-panel p-5 shadow-soft'}>
      {showHeader && (
        <div className="mb-6">
          <p className="text-sm text-slate-400">Quick add</p>
          <h2 className="mt-1 text-xl font-bold text-white">
            Capture a new transaction
          </h2>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="block space-y-2 sm:col-span-2">
            <span className="text-sm font-medium text-slate-200">Title</span>
            <input
              className="field-input"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Groceries, salary, fuel..."
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Amount</span>
            <input
              className="field-input"
              name="amount"
              type="number"
              min="0"
              step="0.01"
              value={form.amount}
              onChange={handleChange}
              placeholder="0.00"
            />
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Type</span>
            <select
              className="field-input"
              name="type"
              value={form.type}
              onChange={handleChange}
            >
              <option value="expense">Expense</option>
              <option value="income">Income</option>
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Category</span>
            <select
              className="field-input"
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </label>

          <label className="block space-y-2">
            <span className="text-sm font-medium text-slate-200">Date</span>
            <input
              className="field-input"
              name="date"
              type="date"
              value={form.date}
              onChange={handleChange}
            />
          </label>

          <label className="block space-y-2 sm:col-span-2">
            <span className="text-sm font-medium text-slate-200">Note</span>
            <textarea
              className="field-input min-h-28 resize-none"
              name="note"
              value={form.note}
              onChange={handleChange}
              placeholder="Optional details for this transaction"
            />
          </label>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-gradient-to-r from-brand-500 to-accent-500 px-4 py-3 text-sm font-semibold text-white shadow-glow transition-transform duration-200 hover:-translate-y-0.5"
        >
          Save transaction
        </button>
      </form>
    </article>
  );
}

export default ExpenseForm;
