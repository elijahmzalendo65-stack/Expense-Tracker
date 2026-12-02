import type {Transaction} from "../types";

const STORAGE_KEY = "spenwise_transactions";

export function getTransactionsFromStorage(): Transaction[] {
    try{
        const saved = localStorage.getItem(STORAGE_KEY);
        if (!saved) return [];
        const parsed: unknown = JSON.parse(saved);
        if (!Array.isArray(parsed)) return [];
        return parsed as Transaction[];
    } catch (error) {
        return [];
    }
}

export function saveTransactions(transactions: Transaction[] ): void {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));

}
