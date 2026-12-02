export type TransactionType = "income" | "expense"

export type ExpenseCategory =
    | "Food"
    | "Transport"
    | "Rent"
    | "Shopping"
    | "Entertainment"
    | "Health"
    | "Education"
    | "Utilities"
    | "Salary"
    | "Business"
    | "Other"

    export interface Transaction {
        id: string
        title: string
        amount: number
        type: TransactionType
        category: ExpenseCategory
        date: string
        note: string
        createdAt: string
        updatedAt: string
    }

    export type TransactionInput = Omit<Transaction, "id" | "createdAt" | "updatedAt">;