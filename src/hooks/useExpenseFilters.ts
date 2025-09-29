'use client';

import { useState, useMemo } from 'react';
import { Expense, ExpenseFilters } from '@/types/expense';
import { filterExpenses, sortExpensesByDate } from '@/utils/analytics';

export const useExpenseFilters = (expenses: Expense[]) => {
  const [filters, setFilters] = useState<ExpenseFilters>({
    category: 'All',
    searchTerm: '',
  });

  const filteredExpenses = useMemo(() => {
    const filtered = filterExpenses(expenses, filters);
    return sortExpensesByDate(filtered);
  }, [expenses, filters]);

  const updateFilter = (key: keyof ExpenseFilters, value: any) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      category: 'All',
      searchTerm: '',
    });
  };

  return {
    filters,
    filteredExpenses,
    updateFilter,
    clearFilters,
    setFilters,
  };
};