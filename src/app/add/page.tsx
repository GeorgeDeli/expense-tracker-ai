'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import MainLayout from '@/components/layout/MainLayout';
import ExpenseForm from '@/components/forms/ExpenseForm';
import { useExpenses } from '@/hooks/useExpenses';
import { ExpenseFormData } from '@/types/expense';

export default function AddExpensePage() {
  const router = useRouter();
  const { createExpense } = useExpenses();
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (formData: ExpenseFormData) => {
    setIsLoading(true);
    try {
      createExpense(formData);
      
      setTimeout(() => {
        setIsLoading(false);
        router.push('/expenses');
      }, 500);
    } catch (error) {
      console.error('Failed to create expense:', error);
      setIsLoading(false);
    }
  };

  return (
    <MainLayout>
      <div className="space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Add New Expense</h1>
          <p className="text-gray-600 mt-2">Track your spending by adding a new expense</p>
        </div>
        
        <ExpenseForm 
          onSubmit={handleSubmit}
          isLoading={isLoading}
          submitLabel="Add Expense"
        />
      </div>
    </MainLayout>
  );
}