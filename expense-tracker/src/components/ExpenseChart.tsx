import type { Transaction } from "../types";

import { formatCurrency } from "../utilis/currency";

interface ExpenseChartProps {
    transactions: Transaction[];
}

export default function ExpenseChart({
    transactions, 
}: ExpenseChartProps) {
    const expenses = transactions.filter (
        (transaction) => transaction.type === "expense"
    );
    
    const categoryTotals = expenses.reduce<Record<string,number>>(
        (totals, transaction) => {
            totals[transaction.category] = (totals[transaction.category] || 0) + transaction.amount
            return totals;
        },
        {}
    );

    const entries = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1]);
    const highestAmount = Math.max(...entries.map((entry) => entry[1]), 0);

    if (entries.length === 0 ) {
        return (
            <div className="-2xl border boder-slate-200 bg-white p-6">
                <h3 className="font-bold text-slate-900">
                    Spending by Category
                </h3>

                <p className="mt-8 text-center text-sm text-slate-500">
                    No expense data available yet.
                </p>
            </div>
        );
    }

    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6">
            <div className="mb-6">
                <h3 className="font-bold text-slate-900">
                    Spending by Category
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                    Where your money is going
                </p>
            </div>

            <div className="space-y-5">
                {entries.map(([category, amount]) => { 
                    const percentage = highestAmount > 0 ? (amount / highestAmount) * 100 : 0;

                    return (
                        <div key={category}>
                            <div className="mb-2 flex justify-between gap-3">
                                <span className="text-sm font-medium text-slate-700">{category}</span>
                                <span className="text-sm font-semibold text-slate-900">{formatCurrency(amount)}</span>
                            </div>
                            <div
                                className="h-3 overflow-hidden rounded-full bg-slate-100"
                                role="img"
                                aria-label={`${category}: ${percentage.toFixed(0)} percentage of the largest category total`}
                            >
                                <div
                                    className="h-full rounded-full bg-indigo-600 transaction-all duration-500"
                                    style={{ width: `${percentage}%` }}
                                />
                            </div>
                        </div>
                    );
                })}
            </div>
        </section>
    );
}