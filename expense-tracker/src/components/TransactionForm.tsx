import { useEffect, useState } from "react";
import type { FormEvent } from "react";

import { X } from "lucide-react";

import type {
    ExpenseCategory,
    Transaction,
    TransactionInput,
    TransactionType,
} from "../types";

import { getLocalDate } from "../utilis/date";

interface TransactionFormProps {
    initialTransaction?: Transaction | null;
    onSubmit: (data: TransactionInput) => void;
    onClose: () => void;
}

const categories: ExpenseCategory[] = [
    "Food",
    "Transport",
    "Rent",
    "Shopping",
    "Entertainment",
    "Health",
    "Education",
    "Utilities",
    "Salary",
    "Business",
    "Other",
];

export default function TransactionForm({
    initialTransaction,
    onSubmit,
    onClose,
}: TransactionFormProps) {
    const [title, setTitle] = useState("");
    const [amount, setAmount] = useState("");
    const [type, setType] = useState<TransactionType>("expense");
    const [category, setCategory] = useState<ExpenseCategory>("Food");
    const [date, setDate] = useState(getLocalDate());
    const [note, setNote] = useState("");
    const [error, setError] = useState("");

    useEffect(() => {
        if (initialTransaction) {
            setTitle(initialTransaction.title);
            setAmount(String(initialTransaction.amount));
            setType(initialTransaction.type);
            setCategory(initialTransaction.category);
            setDate(initialTransaction.date);
            setNote(initialTransaction.note);
        } else {
            setTitle("");
            setAmount("");
            setType("expense");
            setCategory("Food");
            setDate(getLocalDate());
            setNote("");
        }
        setError("");
    }, [initialTransaction]);

    function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
        const numericAmount = Number(amount);

        if (!title.trim()) {
            setError("Please enter a transaction title.");
            return;
        }
        if (!Number.isFinite(numericAmount) || numericAmount <= 0) {
            setError("Enter an amount greater than zero.");
            return;
        }
        if (!date) {
            setError("Please select a transaction date.");
            return;
        }
        onSubmit({
            title: title.trim(),
            amount: numericAmount,
            type,
            category,
            date,
            note: note.trim(),
        });

        onClose();

    }

    const inputClass="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm outline-none focus:border-indigo-500 foucs:ring-2 focus:ring-indigo-100";

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" 
        onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
                onClose();
            }
        }}
         >
            <div className="max-h-[90vh] w-full max-w-md overflow-y-auto rounded-2xl bg-white p-6 shadow-xl">
                <div className="mb-6 flex items-center justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-slate-900">
                            {initialTransaction ? "Edit Transaction" : "Add Transaction"}
                        </h2>

                        <p className="mt-1 text-sm text-slate-500">
                            Record your financial activity.
                        </p>
                    </div>

                    <button onClick={onClose} aria-label="Close form" className="rounded-lg p-2 hover:bg-slate-100"> 
                        <X/>
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Transaction Title
                        </label>

                        <input 
                            type="text" 
                            value={title} 
                            onChange={(e) => setTitle(e.target.value)} 
                            placeholder="eg.Monthly groceries"
                            className={inputClass}
                            maxLength={100}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Amount (KSh)
                        </label>

                        <input 
                            type="number" 
                            min="0.01"
                            step="0.01"
                            value={amount} 
                            onChange={(e) => setAmount(e.target.value)} 
                            placeholder="Enter amount"
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Transaction Type
                        </label>

                        <div className="grid grid-cols-2 gap-3">
                            <button type="button" onClick={() => { setType("income"); setCategory("Salary"); }} className={`rounded-xl border p-3 text-sm font-semibold ${type === "income" ? "border-green-500 bg-green-600 bg-green-50 text-green-700" : "border-slate-200 text-slate-600"}`}>
                                Income
                            </button>

                            <button type="button" onClick={() => { setType("expense"); setCategory("Food"); }} className={`rounded-xl border p-3 font-semibold ${type === "expense" ? "border-red-600 bg-red-600 bg-red-50 text-red-700" : "border-slate-200 text-slate-600"}`}>
                                Expense
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Category
                        </label>
                        <select 
                            value={category} 
                            onChange={(e) => setCategory(e.target.value as ExpenseCategory)} 
                            className={inputClass}
                        >
                            {categories.filter((item) => (type === "income" ? ["Salary", "Business", "Other"].includes(item) : !["Salary", "Business"].includes(item))).map((item) => (
                                <option key={item} value={item}>
                                    {item}
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Date
                        </label>
                        <input 
                            type="date" 
                            value={date} 
                            onChange={(e) => setDate(e.target.value)} 
                            className={inputClass}
                            required
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium">
                            Note (Optional)
                        </label>
                        <textarea 
                            value={note} 
                            onChange={(e) => setNote(e.target.value)} 
                            placeholder="Additional information..."
                            rows={3}
                            maxLength={500}
                            className={`${inputClass}`}
                        />
                    </div>

                    {error && (
                        <p role="alert" className="text-sm text-red-600">
                            {error}
                        </p>
                    )}

                    <div className="flex justify-end gap-3 pt-3">
                        <button type="button" onClick={onClose} className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                            Cancel
                        </button>
                        <button type="submit" className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                            {initialTransaction ? "Save Changes" : "Save Transaction"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}