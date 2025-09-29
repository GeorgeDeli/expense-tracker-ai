'use client';

import { Expense } from '@/types/expense';
import { formatCurrency, formatDate } from '@/utils/formatting';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/utils/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';

interface RecentExpensesProps {
  expenses: Expense[];
}

const RecentExpenses = ({ expenses }: RecentExpensesProps) => {
  const recentExpenses = expenses
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Recent Expenses</CardTitle>
          <Button
            variant="outline"
            size="sm"
            onClick={() => window.location.href = '/expenses'}
          >
            View All
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {recentExpenses.length === 0 ? (
          <div className="text-center py-8">
            <div className="text-gray-400 text-4xl mb-4">📝</div>
            <p className="text-gray-600 mb-4">No recent expenses</p>
            <Button onClick={() => window.location.href = '/add'}>
              Add Your First Expense
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {recentExpenses.map((expense) => (
              <div key={expense.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                <div className={`w-8 h-8 rounded-full ${CATEGORY_COLORS[expense.category]} flex items-center justify-center text-white text-sm`}>
                  {CATEGORY_ICONS[expense.category]}
                </div>
                
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 truncate">
                    {expense.description}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>{expense.category}</span>
                    <span>{formatDate(expense.date)}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(expense.amount)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default RecentExpenses;