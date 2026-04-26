import { useState, useEffect } from 'react';

const STORAGE_KEY = 'budget_tracker_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  function addTransaction(tx) {
    setTransactions((prev) => [{ ...tx, id: crypto.randomUUID() }, ...prev]);
  }

  function deleteTransaction(id) {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  return { transactions, addTransaction, deleteTransaction };
}
