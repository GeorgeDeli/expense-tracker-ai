import { Expense } from '@/types/expense';
import { STORAGE_KEY } from './constants';

export const saveExpenses = (expenses: Expense[]): void => {
  if (typeof window !== 'undefined') {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
  }
};

export const loadExpenses = (): Expense[] => {
  if (typeof window !== 'undefined') {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
  return [];
};

export const addExpense = (expense: Expense): Expense[] => {
  const expenses = loadExpenses();
  const updatedExpenses = [...expenses, expense];
  saveExpenses(updatedExpenses);
  return updatedExpenses;
};

export const updateExpense = (id: string, updatedExpense: Partial<Expense>): Expense[] => {
  const expenses = loadExpenses();
  const updatedExpenses = expenses.map(expense =>
    expense.id === id 
      ? { ...expense, ...updatedExpense, updatedAt: new Date().toISOString() }
      : expense
  );
  saveExpenses(updatedExpenses);
  return updatedExpenses;
};

export const deleteExpense = (id: string): Expense[] => {
  const expenses = loadExpenses();
  const filteredExpenses = expenses.filter(expense => expense.id !== id);
  saveExpenses(filteredExpenses);
  return filteredExpenses;
};

export const clearAllExpenses = (): void => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(STORAGE_KEY);
  }
};