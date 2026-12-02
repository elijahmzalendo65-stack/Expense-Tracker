import type {  LucideIcon } from "lucide-react"

interface SummaryCardProps {
    title: string;
    amount: number;
    icon: LucideIcon;
    description: string;
    formatter: (amount: number) => string;
}

export default function SummaryCard({
     title,
     amount,
     icon: Icon,
     description,
     formatter
}: SummaryCardProps) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-sm font-medium text-slate-500">
                        {title}
                    </p>
                    <h3 className="mt-3 text-2xl font-bold text-slate-900">
                        {formatter(amount)}
                    </h3>
                </div>

                <div className='rounded-xl p-3 ${color}'>
                    <Icon size={23}/>    
                </div>
            </div>
            <p className="mt-4 text-xs text-slate-500">
                {description}
            </p>
        </div>
    );
}