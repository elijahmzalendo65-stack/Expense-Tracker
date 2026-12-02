import {
    Wallet,
    PlusCircle,
    Download,
} from "lucide-react";

interface HeaderProps {
    onAddTransaction: () => void;
    onExport: () => void;
}

export default function Header({ onAddTransaction, onExport }: HeaderProps) {
    return (
        <header className="border-b border-slate-200 bg-white">
            <div className="mx-auto flex-wrap items-center justify-between gap-4 px-4 py-5">
                <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-inigo-600 p-3 text-white">
                        <Wallet size={23}/>
                    </div>
                    <h1 className="text-xl font-bolf text-slate-900">SpendWise</h1>

                    <p className="text-xs text-slate-500">
                        Personal Finance Dashboard
                    </p>
                </div>
            </div>

            <div className="flex gap-2">
                <button onClick={onExport} className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50">
                    <Download size={17}/>
                    <span className="hidden sm:inline">Export CSV</span>
                </button>

                <button onClick={onAddTransaction} className="flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white hover:bg-indigo-700">
                    <PlusCircle size={18}/>
                    Add Transaction
                </button>
            </div>
        </header>
    );
}