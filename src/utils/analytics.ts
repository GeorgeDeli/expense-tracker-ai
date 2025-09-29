import { Expense, ExpenseCategory, ExpenseSummary, ExpenseFilters } from '@/types/expense';
import { EXPENSE_CATEGORIES } from './constants';

export const calculateExpenseSummary = (expenses: Expense[]): ExpenseSummary => {
  const totalExpenses = expenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const monthlyExpenses = expenses.filter(expense => {
    const expenseDate = new Date(expense.date);
    return expenseDate.getMonth() === currentMonth && expenseDate.getFullYear() === currentYear;
  });
  
  const monthlyTotal = monthlyExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  
  const categoryTotals = EXPENSE_CATEGORIES.reduce((acc, category) => {
    acc[category] = expenses
      .filter(expense => expense.category === category)
      .reduce((sum, expense) => sum + expense.amount, 0);
    return acc;
  }, {} as Record<ExpenseCategory, number>);
  
  const topCategory = Object.entries(categoryTotals).reduce((a, b) => 
    categoryTotals[a[0] as ExpenseCategory] > categoryTotals[b[0] as ExpenseCategory] ? a : b
  )[0] as ExpenseCategory;
  
  const averageExpense = expenses.length > 0 ? totalExpenses / expenses.length : 0;
  
  return {
    totalExpenses,
    monthlyTotal,
    categoryTotals,
    topCategory,
    averageExpense,
    expenseCount: expenses.length
  };
};

export const filterExpenses = (expenses: Expense[], filters: ExpenseFilters): Expense[] => {
  return expenses.filter(expense => {
    if (filters.category && filters.category !== 'All' && expense.category !== filters.category) {
      return false;
    }
    
    if (filters.startDate && expense.date < filters.startDate) {
      return false;
    }
    
    if (filters.endDate && expense.date > filters.endDate) {
      return false;
    }
    
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      return expense.description.toLowerCase().includes(searchLower) ||
             expense.category.toLowerCase().includes(searchLower);
    }
    
    return true;
  });
};

export const sortExpensesByDate = (expenses: Expense[], ascending: boolean = false): Expense[] => {
  return [...expenses].sort((a, b) => {
    const dateA = new Date(a.date).getTime();
    const dateB = new Date(b.date).getTime();
    return ascending ? dateA - dateB : dateB - dateA;
  });
};

export const getMonthlyExpenseData = (expenses: Expense[]): Array<{month: string, amount: number}> => {
  const monthlyData: Record<string, number> = {};
  
  expenses.forEach(expense => {
    const date = new Date(expense.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    monthlyData[monthKey] = (monthlyData[monthKey] || 0) + expense.amount;
  });
  
  return Object.entries(monthlyData)
    .map(([month, amount]) => ({ month, amount }))
    .sort((a, b) => a.month.localeCompare(b.month));
};