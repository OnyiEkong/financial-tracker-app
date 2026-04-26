import { useState, useEffect } from 'react';

const STORAGE_KEY = 'budget_tracker_budgets';

export function useBudget() {
  const [budgets, setBudgets] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(budgets));
  }, [budgets]);

  function getBudgetForMonth(month) {
    return budgets[month] ?? null;
  }

  function setBudgetForMonth(month, amount) {
    setBudgets((prev) => ({ ...prev, [month]: amount }));
  }

  return { getBudgetForMonth, setBudgetForMonth };
}
