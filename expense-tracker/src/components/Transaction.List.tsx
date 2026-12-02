
import {
    ArrowDownCircle,
    ArrowUpCircle,
    Pencil,
    Trash2,
    Receipt,
} from "lucide-react";

import type { Transaction } from "../types";

import { formatCurrency } from "../utilis/currency";
import { formatDate } from "../utilis/date";

interface TransactionListProps {
    transactions: Transaction[];
    onEdit: (transaction: Transaction) => void;
    onDelete: (id: string) => void;
}

export default function TransactionList ({
    transactions,
    onEdit,
    onDelete,

}: TransactionListProps) {
    if (transactions.length === 0 ) {
        return (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white py-16 text-center">
                <Receipt size={42} className="mx-auto text-slate-400"/>
                <h3 className="mt-4 font-semibold text-slate-800">
                    No transaction found
                </h3>
                <p className="mt-2 text-sm text-slate-500">
                    Add a transaction or adjust your filters
                </p>
            </div>
        );
    }

    return (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="hidden grid-cols-5 gap-4 border-b bg-slate-50 px-5 py-4 text-xs font-semibold uppercase tracking-wide text-slate-500 md:grid">
                <span className="col-span-2">Transaction</span>
                <span>Category</span>
                <span>Date</span>
                <span className="text-right">Amount</span>
            </div>

            <div className="divide-y divide-slate-100">
                {transactions.map((transaction) => {
                    const isIncome = transaction.type === "income";

                    return (
                        <div key={transaction.id} className="grid grid-clos-1 gap-3 px-5 py-4 transition hover:bg-slate-50 md:grid-cols-5 md:items-center md:gap-4">
                            <div className="flex min-w-0 items-center gap-3 mid:col-span-2">
                                <div className={'rounded-xl p-3 ${ isIncome ? "bg-green-50 text-green-600": bg-red-50 text-red-600 }'} >
                                    {isIncome ? (
                                        <ArrowDownCircle size={22} />
                                    ) : (
                                        <ArrowUpCircle size={22} />
                                    )}
                                </div>
                                
                                <div className="min-w-0">
                                    <h3 className="truncate font-semibold text-slate-800">
                                        {transaction.title}
                                    </h3>
                                    <p className="mt-1 text-xs text-slate-500">
                                        {transaction.note || transaction.type}
                                    </p>
                                </div>
                            </div>

                            <div>
                                <span className="inline-block rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                                    {transaction.category}
                                </span>
                            </div>

                            <p className="text-sm text-slate-500">
                                {formatDate(transaction.date)}
                            </p>

                            <div className="flex items-center justify-between gap-3 md:justify-end">
                                <span className={'font-bold  ${ isIncome ? "text-green-600" : "text-red-600"}'}>
                                    {isIncome ? "+" : "-"}{formatCurrency(transaction.amount)}
                                </span>

                                <div className="flex gap-1">
                                    <button onClick={() => onEdit(transaction)} aria-label="Edit transaction" className="rounded-lg p-2 text-slate-500 hover:big-indigo-50 hover:text-indigo-600">
                                        <Pencil size={17}/>
                                    </button>
                                    <button
                                        onClick={() => {
                                            if (window.confirm("Delete this transaction?")) {
                                                onDelete(transaction.id);
                                            }
                                        }}
                                        aria-label="Delete transaction"
                                        className="rounded-lg p-2 text-slate-500 hover:bg-red-50 hover:text-red-600"
                                    >
                                        <Trash2 size={17} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    );
}
