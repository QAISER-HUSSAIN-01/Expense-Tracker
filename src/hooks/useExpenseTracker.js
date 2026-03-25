import { useMemo, useState } from 'react';
import { defaultCategories, initialTransactions } from '../data/mockExpenses';
import useLocalStorage from './useLocalStorage';

const INITIAL_FILTERS = {
  search: '',
  type: 'all',
  category: 'all',
  month: 'all',
};

const DEFAULT_MONTHLY_BUDGET = 60000;

function getMonthKey(dateValue) {
  return String(dateValue).slice(0, 7);
}

function formatMonthLabel(monthKey) {
  const [year, month] = monthKey.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', {
    month: 'long',
    year: 'numeric',
  }).format(new Date(year, month - 1, 1));
}

function formatShortMonth(dateValue) {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    year: '2-digit',
  }).format(new Date(dateValue));
}

function createTransaction(transaction) {
  return {
    ...transaction,
    id: crypto.randomUUID(),
    amount: Number(transaction.amount),
  };
}

function useExpenseTracker() {
  const [transactions, setTransactions] = useLocalStorage(
    'expense-tracker-transactions',
    initialTransactions,
  );
  const [monthlyBudget, setMonthlyBudget] = useLocalStorage(
    'expense-tracker-monthly-budget',
    DEFAULT_MONTHLY_BUDGET,
  );
  const [filters, setFilters] = useState(INITIAL_FILTERS);

  const sortedTransactions = useMemo(
    () =>
      [...transactions].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
      ),
    [transactions],
  );

  const filteredTransactions = useMemo(() => {
    return sortedTransactions.filter((transaction) => {
      const matchesSearch = [transaction.title, transaction.note]
        .join(' ')
        .toLowerCase()
        .includes(filters.search.toLowerCase());

      const matchesType =
        filters.type === 'all' || transaction.type === filters.type;

      const matchesCategory =
        filters.category === 'all' || transaction.category === filters.category;

      const matchesMonth =
        filters.month === 'all' || getMonthKey(transaction.date) === filters.month;

      return matchesSearch && matchesType && matchesCategory && matchesMonth;
    });
  }, [filters, sortedTransactions]);

  const metrics = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === 'income')
      .reduce((sum, item) => sum + item.amount, 0);

    const expenses = transactions
      .filter((item) => item.type === 'expense')
      .reduce((sum, item) => sum + item.amount, 0);

    const savings = income - expenses;
    const balance = savings;
    const savingsRate = income ? Math.max(0, Math.round((savings / income) * 100)) : 0;
    const remainingBudget = monthlyBudget - expenses;

    return {
      income,
      expenses,
      savings,
      balance,
      savingsRate,
      budget: monthlyBudget,
      remainingBudget,
    };
  }, [monthlyBudget, transactions]);

  const chartSeries = useMemo(() => {
    const expenseTransactions = [...transactions]
      .filter((item) => item.type === 'expense')
      .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());

    if (!expenseTransactions.length) {
      return [];
    }

    const firstDate = new Date(expenseTransactions[0].date);
    const currentDate = new Date();
    const buckets = [];

    const cursor = new Date(firstDate.getFullYear(), firstDate.getMonth(), 1);
    const end = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);

    while (cursor <= end) {
      const key = `${cursor.getFullYear()}-${String(
        cursor.getMonth() + 1,
      ).padStart(2, '0')}`;

      const value = expenseTransactions
        .filter((item) => getMonthKey(item.date) === key)
        .reduce((sum, item) => sum + item.amount, 0);

      buckets.push({
        key,
        label: formatShortMonth(cursor),
        year: String(cursor.getFullYear()),
        value,
      });

      cursor.setMonth(cursor.getMonth() + 1);
    }

    return buckets;
  }, [transactions]);

  const chartYears = useMemo(() => {
    return [...new Set(chartSeries.map((item) => item.year))].sort((a, b) =>
      Number(b) - Number(a),
    );
  }, [chartSeries]);

  const categoryData = useMemo(() => {
    const grouped = transactions
      .filter((item) => item.type === 'expense')
      .reduce((acc, item) => {
        acc[item.category] = (acc[item.category] || 0) + item.amount;
        return acc;
      }, {});

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [transactions]);

  const availableMonths = useMemo(() => {
    return [...new Set(sortedTransactions.map((item) => getMonthKey(item.date)))]
      .sort((a, b) => (a < b ? 1 : -1))
      .map((month) => ({
        value: month,
        label: formatMonthLabel(month),
      }));
  }, [sortedTransactions]);

  const addTransaction = (transaction) => {
    setTransactions((current) => [createTransaction(transaction), ...current]);
  };

  const deleteTransaction = (id) => {
    setTransactions((current) => current.filter((item) => item.id !== id));
  };

  return {
    transactions: sortedTransactions,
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
    categories: defaultCategories,
    availableMonths,
  };
}

export default useExpenseTracker;
