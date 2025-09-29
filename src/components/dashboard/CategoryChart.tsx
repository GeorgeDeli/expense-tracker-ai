'use client';

import { ExpenseCategory } from '@/types/expense';
import { formatCurrency } from '@/utils/formatting';
import { CATEGORY_COLORS, CATEGORY_ICONS } from '@/utils/constants';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

interface CategoryChartProps {
  categoryTotals: Record<ExpenseCategory, number>;
  totalAmount: number;
}

const CategoryChart = ({ categoryTotals, totalAmount }: CategoryChartProps) => {
  const sortedCategories = Object.entries(categoryTotals)
    .filter(([_, amount]) => amount > 0)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 6);

  if (sortedCategories.length === 0) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Spending by Category</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <div className="text-gray-400 text-4xl mb-4">📊</div>
            <p className="text-gray-600">No expenses to display</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Spending by Category</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {sortedCategories.map(([category, amount]) => {
            const percentage = totalAmount > 0 ? (amount / totalAmount) * 100 : 0;
            
            return (
              <div key={category} className="space-y-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">
                      {CATEGORY_ICONS[category as ExpenseCategory]}
                    </span>
                    <span className="font-medium text-gray-900">{category}</span>
                  </div>
                  <div className="text-right">
                    <span className="font-semibold text-gray-900">
                      {formatCurrency(amount)}
                    </span>
                    <span className="text-sm text-gray-500 ml-2">
                      ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                </div>
                
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div
                    className={`h-2 rounded-full ${CATEGORY_COLORS[category as ExpenseCategory]}`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
};

export default CategoryChart;