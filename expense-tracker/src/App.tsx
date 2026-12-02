
import { useMemo, useState } from "react";

import {
  Wallet,
  TrendingUp,
  TrendingDown,
  PiggyBank,
} from "lucide-react";

import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import TransactionForm from "./components/TransactionForm";
import TransactionFilters from "./components/TransactionFilters";
import ExpenseChart from "./components/ExpenseChart";

import { useTransactions } from "./hooks/useTransactions";

import type {
  ExpenseCategory,
  Transaction,
  TransactionInput,
  TransactionType,
} from "./types";

const formatCurrency = (amount: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(amount);

function getCurrentMonth() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
}

function TransactionList({
  transactions,
  onEdit,
  onDelete,
}: {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
  onDelete: (id: Transaction["id"]) => void;
}) {
  if (transactions.length === 0) {
    return (
      <p className="rounded-lg border border-slate-200 bg-white p-6 text-center text-sm text-slate-500">
        No transactions found.
      </p>
    );
  }

  return (
    <ul className="divide-y divide-slate-200 rounded-lg border border-slate-200 bg-white">
      {transactions.map((transaction) => (
        <li
          key={transaction.id}
          className="flex flex-wrap items-center justify-between gap-4 p-4"
        >
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">
              {transaction.title}
            </p>
            <p className="mt-1 text-sm text-slate-500">
              {transaction.category} · {transaction.date}
              {transaction.note ? ` · ${transaction.note}` : ""}
            </p>
          </div>
          <div className="flex items-center gap-4">
            <span
              className={`font-semibold ${
                transaction.type === "income" ? "text-emerald-600" : "text-rose-600"
              }`}
            >
              {transaction.type === "income" ? "+" : "−"}
              {formatCurrency(transaction.amount)}
            </span>
            <button
              type="button"
              onClick={() => onEdit(transaction)}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Edit
            </button>
            <button
              type="button"
              onClick={() => onDelete(transaction.id)}
              className="text-sm font-semibold text-rose-600 hover:text-rose-800"
            >
              Delete
            </button>
          </div>
        </li>
      ))}
    </ul>
  );
}

export default function App() {
  const {
    transactions,
    addTransaction,
    updateTransaction,
    deleteTransaction,
  } = useTransactions();

  const [showForm, setShowForm] = useState(false);

  const [editingTransaction, setEditingTransaction] =
    useState<Transaction | null>(null);

  const [search, setSearch] = useState("");

  const [category, setCategory] =
    useState<ExpenseCategory | "all">("all");

  const [type, setType] =
    useState<TransactionType | "all">("all");

  const [month, setMonth] = useState(getCurrentMonth());

  // Calculate financial statistics.
  const statistics = useMemo(() => {
    const income = transactions
      .filter((item) => item.type === "income")
      .reduce((total, item) => total + item.amount, 0);

    const expenses = transactions
      .filter((item) => item.type === "expense")
      .reduce((total, item) => total + item.amount, 0);

    const monthlyExpenses = transactions
      .filter(
        (item) =>
          item.type === "expense" &&
          item.date.startsWith(getCurrentMonth())
      )
      .reduce((total, item) => total + item.amount, 0);

    return {
      income,
      expenses,
      balance: income - expenses,
      monthlyExpenses,
    };
  }, [transactions]);

  // Apply search, category, type and month filters.
  const filteredTransactions = useMemo(() => {
    return transactions
      .filter((transaction) => {
        const matchesSearch =
          transaction.title
            .toLowerCase()
            .includes(search.toLowerCase().trim()) ||
          transaction.note
            .toLowerCase()
            .includes(search.toLowerCase().trim());

        const matchesCategory =
          category === "all" ||
          transaction.category === category;

        const matchesType =
          type === "all" || transaction.type === type;

        const matchesMonth =
          !month || transaction.date.startsWith(month);

        return (
          matchesSearch &&
          matchesCategory &&
          matchesType &&
          matchesMonth
        );
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [transactions, search, category, type, month]);

  function handleAddTransaction() {
    setEditingTransaction(null);
    setShowForm(true);
  }

  function handleEditTransaction(transaction: Transaction) {
    setEditingTransaction(transaction);
    setShowForm(true);
  }

  function handleFormSubmit(data: TransactionInput) {
    if (editingTransaction) {
      updateTransaction(editingTransaction.id, data);
    } else {
      addTransaction(data);
    }

    setEditingTransaction(null);
  }

  function closeForm() {
    setShowForm(false);
    setEditingTransaction(null);
  }

  // Export all transactions as a CSV file.
  function handleExport() {
    if (transactions.length === 0) {
      window.alert("There are no transactions to export.");
      return;
    }

    const headers = [
      "Title",
      "Amount",
      "Type",
      "Category",
      "Date",
      "Note",
    ];

    const rows = transactions.map((item) => [
      item.title,
      item.amount,
      item.type,
      item.category,
      item.date,
      item.note,
    ]);

    function escapeCSV(value: string | number) {
      const text = String(value).replace(/"/g, '""');
      return `"${text}"`;
    }

    const csvContent = [
      headers.map(escapeCSV).join(","),
      ...rows.map((row) => row.map(escapeCSV).join(",")),
    ].join("\n");

    const blob = new Blob(
      ["\uFEFF" + csvContent],
      { type: "text/csv;charset=utf-8;" }
    );

    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");
    link.href = url;
    link.download = "spendwise-transactions.csv";

    document.body.appendChild(link);
    link.click();
    link.remove();

    URL.revokeObjectURL(url);
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <Header
        onAddTransaction={handleAddTransaction}
        onExport={handleExport}
      />

      <main className="mx-auto max-w-7xl px-4 py-8">

        {/* Dashboard introduction */}
        <section className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
            Financial Overview
          </p>

          <h2 className="mt-2 text-2xl font-bold text-slate-900 sm:text-3xl">
            Your Money Dashboard
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Track your income, expenses and financial balance.
          </p>
        </section>

        {/* Financial summary cards */}
        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

          <SummaryCard
            title="Total Balance"
            amount={statistics.balance}
            icon={Wallet}
            description="Income minus expenses"
            formatter={formatCurrency}
          />

          <SummaryCard
            title="Total Income"
            amount={statistics.income}
            icon={TrendingUp}
            description="All recorded income"
            formatter={formatCurrency}
          />

          <SummaryCard
            title="Total Expenses"
            amount={statistics.expenses}
            icon={TrendingDown}
            description="All recorded expenses"
            formatter={formatCurrency}
          />

          <SummaryCard
            title="This Month's Expenses"
            amount={statistics.monthlyExpenses}
            icon={PiggyBank}
            description="Expenses recorded this month"
            formatter={formatCurrency}
          />

        </section>

        {/* Expense chart */}
        <section className="mb-8">
          <ExpenseChart transactions={filteredTransactions} />
        </section>

        {/* Transaction section */}
        <section>
          <div className="mb-5">
            <h2 className="text-xl font-bold text-slate-900">
              Recent Transactions
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage your financial records.
            </p>
          </div>

          <div className="mb-5">
            <TransactionFilters
              search={search}
              setSearch={setSearch}
              category={category}
              setCategory={setCategory}
              type={type}
              setType={setType}
              month={month}
              setMonth={setMonth}
            />
          </div>

          <div className="mb-3 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-500">
              {filteredTransactions.length} transactions found
            </p>

            <button
              onClick={() => {
                setSearch("");
                setCategory("all");
                setType("all");
                setMonth("");
              }}
              className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
            >
              Clear filters
            </button>
          </div>

          <TransactionList
            transactions={filteredTransactions}
            onEdit={handleEditTransaction}
            onDelete={deleteTransaction}
          />
        </section>

      </main>

      {/* Footer */}
      <footer className="mt-16 border-t border-slate-200 bg-white px-4 py-8 text-center">
        <h3 className="font-bold text-slate-800">
          SpendWise
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          Take control of your finances, one transaction at a time.
        </p>

        <p className="mt-2 text-xs text-slate-400">
          © {new Date().getFullYear()} SpendWise. Learning project.
        </p>
      </footer>

      {/* Add/Edit transaction modal */}
      {showForm && (
        <TransactionForm
          initialTransaction={editingTransaction}
          onSubmit={handleFormSubmit}
          onClose={closeForm}
        />
      )}

    </div>
  );
}
