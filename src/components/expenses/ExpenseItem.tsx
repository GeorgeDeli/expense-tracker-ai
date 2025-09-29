'use client';

import { useState } from 'react';
import { Expense } from '@/types/expense';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/utils/constants';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';

interface ExpenseItemProps {
  expense: Expense;
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

const ExpenseItem = ({ expense, onEdit, onDelete }: ExpenseItemProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this expense?')) {
      setIsDeleting(true);
      try {
        await onDelete(expense.id);
      } catch (error) {
        console.error('Failed to delete expense:', error);
        setIsDeleting(false);
      }
    }
  };

  return (
    <Card className="hover:shadow-md transition-shadow">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className={`w-10 h-10 rounded-full ${CATEGORY_COLORS[expense.category]} flex items-center justify-center text-white text-lg`}>
              {CATEGORY_ICONS[expense.category]}
            </div>
            
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900 truncate">
                  {expense.description}
                </h3>
                <span className="text-lg font-bold text-gray-900">
                  {formatCurrency(expense.amount)}
                </span>
              </div>
              
              <div className="flex items-center justify-between text-sm text-gray-600 mt-1">
                <span className="font-medium">{expense.category}</span>
                <span>{formatDate(expense.date)}</span>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2 ml-4">
            <Button
              variant="outline"
              size="sm"
              onClick={() => onEdit(expense)}
              className="text-blue-600 hover:text-blue-700"
            >
              Edit
            </Button>
            <Button
              variant="destructive"
              size="sm"
              onClick={handleDelete}
              disabled={isDeleting}
              className="text-red-600 hover:text-red-700"
            >
              {isDeleting ? 'Deleting...' : 'Delete'}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ExpenseItem;