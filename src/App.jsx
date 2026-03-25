import { useState } from 'react';
import { ArrowDownLeft, ArrowUpRight, PiggyBank, Wallet } from 'lucide-react';
import AppShell from './components/layout/AppShell';
import Header from './components/layout/Header';
import SummaryCard from './components/cards/SummaryCard';
import BudgetProgress from './components/cards/BudgetProgress';
import ExpenseForm from './components/expenses/ExpenseForm';
import ExpenseList from './components/expenses/ExpenseList';
import FilterBar from './components/expenses/FilterBar';
import SpendingBarChart from './components/charts/SpendingBarChart';
import CategoryBreakdown from './components/charts/CategoryBreakdown';
import useExpenseTracker from './hooks/useExpenseTracker';
import { formatCurrency } from './utils/currency';
import Modal from './components/ui/Modal';

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const {
    transactions,
    filteredTransactions,
    filters,
    metrics,
    chartSeries,
    chartYears,
    categoryData,
    addTransaction,
    deleteTransaction,
    setFilters,
    setMonthlyBudget,
    categories,
    availableMonths,
  } = useExpenseTracker();

  return (
    <AppShell>
      <Header onOpenModal={() => setIsModalOpen(true)} />

      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <SummaryCard
          title="Current Balance"
          value={formatCurrency(metrics.balance)}
          note="Updated from your latest entries"
          icon={Wallet}
          tone="brand"
        />
        <SummaryCard
          title="Total Income"
          value={formatCurrency(metrics.income)}
          note="All incoming cash flow"
          icon={ArrowDownLeft}
          tone="income"
        />
        <SummaryCard
          title="Total Expenses"
          value={formatCurrency(metrics.expenses)}
          note="Tracked outgoing spend"
          icon={ArrowUpRight}
          tone="expense"
        />
        <SummaryCard
          title="Net Savings"
          value={formatCurrency(metrics.savings)}
          note={`${metrics.savingsRate}% savings rate`}
          icon={PiggyBank}
          tone="accent"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.3fr_0.9fr]">
        <SpendingBarChart data={chartSeries} years={chartYears} />
        <BudgetProgress
          spent={metrics.expenses}
          budget={metrics.budget}
          remaining={metrics.remainingBudget}
          onBudgetChange={setMonthlyBudget}
        />
      </section>

      <section className="grid gap-4">
        <CategoryBreakdown data={categoryData} />
      </section>

      <section className="grid gap-4">
        <FilterBar
          filters={filters}
          setFilters={setFilters}
          categories={categories}
          months={availableMonths}
          totalResults={filteredTransactions.length}
          totalTransactions={transactions.length}
        />
        <ExpenseList items={filteredTransactions} onDelete={deleteTransaction} />
      </section>

      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Add transaction"
      >
        <ExpenseForm
          onSubmit={(transaction) => {
            addTransaction(transaction);
            setIsModalOpen(false);
          }}
          categories={categories}
          showHeader={false}
          embedded
        />
      </Modal>
    </AppShell>
  );
}

export default App;
