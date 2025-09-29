'use client';

import { Expense } from '@/types/expense';
import { formatCurrency } from '@/utils/formatting';
import { exportToCSV } from '@/utils/export';
import ExpenseItem from './ExpenseItem';
import { Button } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
  isLoading?: boolean;
}

const ExpenseList = ({ expenses, onEdit, onDelete, isLoading = false }: ExpenseListProps) => {
  const totalAmount = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  const handleExport = () => {
    if (expenses.length > 0) {
      exportToCSV(expenses);
    }
  };

  if (isLoading) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
          <p className="text-gray-600 mt-2">Loading expenses...</p>
        </CardContent>
      </Card>
    );
  }

  if (expenses.length === 0) {
    return (
      <Card>
        <CardContent className="p-8 text-center">
          <div className="text-gray-400 text-6xl mb-4">📋</div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No expenses found</h3>
          <p className="text-gray-600 mb-4">
            You haven't added any expenses yet, or no expenses match your current filters.
          </p>
          <Button onClick={() => window.location.href = '/add'}>
            Add Your First Expense
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-lg">
              Expenses ({expenses.length})
            </CardTitle>
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm text-gray-600">Total</p>
                <p className="text-xl font-bold text-gray-900">
                  {formatCurrency(totalAmount)}
                </p>
              </div>
              <Button
                variant="outline"
                onClick={handleExport}
                className="whitespace-nowrap"
              >
                Export CSV
              </Button>
            </div>
          </div>
        </CardHeader>
      </Card>

      <div className="space-y-3">
        {expenses.map((expense) => (
          <ExpenseItem
            key={expense.id}
            expense={expense}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

export default ExpenseList;