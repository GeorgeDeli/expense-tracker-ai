'use client';

import { useState, useEffect, useCallback } from 'react';
import { Expense, ExpenseFormData, ExpenseFilters } from '@/types/expense';
import { loadExpenses, addExpense, updateExpense, deleteExpense } from '@/utils/storage';
import { generateId, formatDateForInput } from '@/utils/formatting';

export const useExpenses = () => {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const savedExpenses = loadExpenses();
    setExpenses(savedExpenses);
    setLoading(false);
  }, []);

  const createExpense = useCallback((formData: ExpenseFormData) => {
    const newExpense: Expense = {
      id: generateId(),
      amount: parseFloat(formData.amount),
      category: formData.category,
      description: formData.description,
      date: formData.date,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedExpenses = addExpense(newExpense);
    setExpenses(updatedExpenses);
    return newExpense;
  }, []);

  const editExpense = useCallback((id: string, updates: Partial<Expense>) => {
    const updatedExpenses = updateExpense(id, updates);
    setExpenses(updatedExpenses);
  }, []);

  const removeExpense = useCallback((id: string) => {
    const updatedExpenses = deleteExpense(id);
    setExpenses(updatedExpenses);
  }, []);

  const refreshExpenses = useCallback(() => {
    const savedExpenses = loadExpenses();
    setExpenses(savedExpenses);
  }, []);

  return {
    expenses,
    loading,
    createExpense,
    editExpense,
    removeExpense,
    refreshExpenses,
  };
};