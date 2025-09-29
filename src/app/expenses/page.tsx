'use client';

import { useState, useEffect } from 'react';
import MainLayout from '@/components/layout/MainLayout';
import ExpenseFilters from '@/components/expenses/ExpenseFilters';
import ExpenseList from '@/components/expenses/ExpenseList';
import ExpenseForm from '@/components/forms/ExpenseForm';
import { useExpenses } from '@/hooks/useExpenses';
import { useExpenseFilters } from '@/hooks/useExpenseFilters';
import { Expense, ExpenseFormData } from '@/types/expense';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

export default function ExpensesPage() {
  const { expenses, loading, editExpense, removeExpense } = useExpenses();
  const { filters, filteredExpenses, updateFilter, clearFilters } = useExpenseFilters(expenses);
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const [isEditFormVisible, setIsEditFormVisible] = useState(false);

  const handleEdit = (expense: Expense) => {
    setEditingExpense(expense);
    setIsEditFormVisible(true);
  };

  const handleEditSubmit = (formData: ExpenseFormData) => {
    if (editingExpense) {
      editExpense(editingExpense.id, {
        amount: parseFloat(formData.amount),
        category: formData.category,
        description: formData.description,
        date: formData.date,
      });
      setIsEditFormVisible(false);
      setEditingExpense(null);
    }
  };

  const handleDelete = async (id: string) => {
    removeExpense(id);
  };

  const handleCancelEdit = () => {
    setIsEditFormVisible(false);
    setEditingExpense(null);
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Expenses</h1>
            <p className="text-gray-600 mt-2">Manage and track all your expenses</p>
          </div>
          <Button onClick={() => window.location.href = '/add'}>
            Add New Expense
          </Button>
        </div>

        <ExpenseFilters
          filters={filters}
          onFilterChange={updateFilter}
          onClearFilters={clearFilters}
        />

        {isEditFormVisible && editingExpense && (
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold">Edit Expense</h2>
                <Button variant="outline" onClick={handleCancelEdit}>
                  Cancel
                </Button>
              </div>
              <div className="max-w-md mx-auto">
                <ExpenseForm
                  onSubmit={handleEditSubmit}
                  initialData={{
                    amount: editingExpense.amount.toString(),
                    category: editingExpense.category,
                    description: editingExpense.description,
                    date: editingExpense.date,
                  }}
                  submitLabel="Update Expense"
                />
              </div>
            </CardContent>
          </Card>
        )}

        <ExpenseList
          expenses={filteredExpenses}
          onEdit={handleEdit}
          onDelete={handleDelete}
          isLoading={loading}
        />
      </div>
    </MainLayout>
  );
}