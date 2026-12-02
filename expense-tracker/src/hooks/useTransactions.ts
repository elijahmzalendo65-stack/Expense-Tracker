import { useState, useEffect } from "react";
import type {
    Transaction,
    TransactionInput,
} from "../types";

import {getTransactionsFromStorage, saveTransactions} from "../utilis/storage";


export function useTransactions() {
    const [transactions, setTransactions] = useState<Transaction[]>(getTransactionsFromStorage);

    useEffect(() => {
        saveTransactions(transactions);
    }, [transactions]);

    function addTransaction(data: TransactionInput) {
        const now = new Date().toISOString();
        const newTransaction: Transaction = {
            ...data,
            id: crypto.randomUUID(),
            createdAt: now,
            updatedAt: now,
        };
        setTransactions((prev) => [newTransaction, ...prev]);

    }

    function updateTransaction(id: string, data: TransactionInput) {
        
        setTransactions((Previous) => Previous.map((transaction) => transaction.id === id ? { ...transaction, ...data, updatedAt: new Date().toISOString() } : transaction));

    }
    function deleteTransaction(id: string) {
        setTransactions((previous) => previous.filter((transaction) => transaction.id !== id));
    }

    function clearTransactions() {
        setTransactions([]);
    }

    return {
        transactions,
        addTransaction,
        updateTransaction,
        deleteTransaction,
        clearTransactions,
    };

}