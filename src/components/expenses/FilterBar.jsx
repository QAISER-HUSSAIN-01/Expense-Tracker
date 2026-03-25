function FilterBar({
  filters,
  setFilters,
  categories,
  months,
  totalResults,
  totalTransactions,
}) {
  const updateFilter = (key, value) => {
    setFilters((current) => ({ ...current, [key]: value }));
  };

  return (
    <article className="glass-panel p-4 shadow-soft">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm text-slate-400">Transactions</p>
            <h2 className="text-xl font-bold text-white">Recent activity</h2>
          </div>
          <span className="text-sm text-slate-500">
            Showing {totalResults} of {totalTransactions} items
          </span>
        </div>

        <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <input
            className="field-input md:col-span-2 xl:col-span-1"
            placeholder="Search title or note"
            value={filters.search}
            onChange={(event) => updateFilter('search', event.target.value)}
          />
          <select
            className="field-input"
            value={filters.type}
            onChange={(event) => updateFilter('type', event.target.value)}
          >
            <option value="all">All types</option>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
          <select
            className="field-input"
            value={filters.category}
            onChange={(event) => updateFilter('category', event.target.value)}
          >
            <option value="all">All categories</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
          <select
            className="field-input"
            value={filters.month}
            onChange={(event) => updateFilter('month', event.target.value)}
          >
            <option value="all">All months</option>
            {months.map((month) => (
              <option key={month.value} value={month.value}>
                {month.label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </article>
  );
}

export default FilterBar;
