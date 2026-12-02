import { Search } from "lucide-react";

import type {
    ExpenseCategory,
    TransactionType,
} from "../types";

interface TransactionFiltersProps {
    search: string;
    setSearch: (value: string) => void;
    category: ExpenseCategory | "all";
    setCategory: (value: ExpenseCategory | "all") => void;
    type: TransactionType | "all";
    setType: (value: TransactionType | "all") => void;

    month: string | "all";
    setMonth: (value: string | "all") => void;
}

const categories: (ExpenseCategory | "all")[] = [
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

export default function TransactionFilters({
    search,
    setSearch,
    category,
    setCategory,
    type,
    setType,
    month,
    setMonth,
}: TransactionFiltersProps) {
    const currentDate = new Date();
    const monthOptions = Array.from({ length: 12 }, (_, index) => {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth() - index, 1);
        return date.toISOString().slice(0, 7);
    });
    if (month !== "all" && !monthOptions.includes(month)) {
        monthOptions.push(month);
    }

    return (
       <div className="ronded-xl border border-slate-200 bg-white p-4">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-4">
            <div className="relative">
                <Search size={18} className="absolute left-3 top-3.5 text-slate-400"/>
                <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transactions..."
                className="w-full rounded-xl border border-slate-200 py-3 pl-10 pr-3 text-sm outline-none focus:border-indigo-500"
                />
            </div>

            <select 
            value={type}
            onChange={(e) => setType(e.target.value as TransactionType | "all")} 
            className="rounded-xl bodrer border-slate-200 bg-white px-3 py-3 text-sm"
            >
                <option value="All">All types</option>
                <option value="Income">Income</option>
                <option value="Expense">Expense</option>
            </select>

            <select
            value={category}
            onChange={(e) => setCategory(e.target.value as ExpenseCategory | "all")}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
            >
                <option value="all">All Categories</option>

                {categories.slice(0, -1).map((item) =>
                (
                    <option key={item} value={item}>{item}</option>
                ))}
            </select>

            <select
            value={month}
            onChange={(e) => setMonth(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-3 text-sm"
            >
                <option value="all">All months</option>
                {monthOptions.map((item) => (
                    <option key={item} value={item}>
                        {new Date(`${item}-01T00:00:00`).toLocaleDateString(undefined, {
                            month: "long",
                            year: "numeric",
                        })}
                    </option>
                ))}
            </select>
        </div>
       </div>
    );
}
