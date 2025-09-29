'use client';

import MainLayout from '@/components/layout/MainLayout';
import { useExpenses } from '@/hooks/useExpenses';
import { calculateExpenseSummary, getMonthlyExpenseData } from '@/utils/analytics';
import { formatCurrency } from '@/utils/formatting';
import SummaryCard from '@/components/dashboard/SummaryCard';
import CategoryChart from '@/components/dashboard/CategoryChart';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';

export default function AnalyticsPage() {
  const { expenses, loading } = useExpenses();
  const summary = calculateExpenseSummary(expenses);
  const monthlyData = getMonthlyExpenseData(expenses);

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center py-12">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Loading analytics...</span>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Analytics</h1>
          <p className="text-gray-600 mt-2">
            Detailed insights into your spending patterns and financial trends
          </p>
        </div>

        {expenses.length === 0 ? (
          <Card>
            <CardContent className="p-8 text-center">
              <div className="text-gray-400 text-6xl mb-4">📈</div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">No Data Available</h3>
              <p className="text-gray-600 mb-4">
                Add some expenses to see detailed analytics and insights.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <SummaryCard
                title="Total Spent"
                value={formatCurrency(summary.totalExpenses)}
                icon="💸"
                subtitle={`Across ${summary.expenseCount} expenses`}
              />
              
              <SummaryCard
                title="Monthly Average"
                value={formatCurrency(summary.monthlyTotal)}
                icon="📊"
                subtitle="Current month"
              />
              
              <SummaryCard
                title="Highest Category"
                value={summary.topCategory}
                icon="📋"
                subtitle={formatCurrency(summary.categoryTotals[summary.topCategory])}
              />
              
              <SummaryCard
                title="Average Per Expense"
                value={formatCurrency(summary.averageExpense)}
                icon="🎯"
                subtitle="Mean expense amount"
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <CategoryChart
                categoryTotals={summary.categoryTotals}
                totalAmount={summary.totalExpenses}
              />

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Trends</CardTitle>
                </CardHeader>
                <CardContent>
                  {monthlyData.length === 0 ? (
                    <div className="text-center py-8">
                      <p className="text-gray-600">No monthly data available</p>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {monthlyData.slice(-6).map((data) => {
                        const date = new Date(data.month + '-01');
                        const monthName = date.toLocaleDateString('en-US', { 
                          year: 'numeric', 
                          month: 'long' 
                        });
                        
                        return (
                          <div key={data.month} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <span className="font-medium text-gray-900">{monthName}</span>
                            <span className="font-semibold text-gray-900">
                              {formatCurrency(data.amount)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>Spending Insights</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">
                      {Object.values(summary.categoryTotals).filter(amount => amount > 0).length}
                    </div>
                    <div className="text-sm text-blue-600 font-medium">Active Categories</div>
                  </div>
                  
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">
                      {expenses.filter(e => new Date(e.date).getMonth() === new Date().getMonth()).length}
                    </div>
                    <div className="text-sm text-green-600 font-medium">This Month's Expenses</div>
                  </div>
                  
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">
                      {Math.max(...expenses.map(e => e.amount)) === Math.min(...expenses.map(e => e.amount)) 
                        ? formatCurrency(Math.max(...expenses.map(e => e.amount)))
                        : formatCurrency(Math.max(...expenses.map(e => e.amount)) - Math.min(...expenses.map(e => e.amount)))
                      }
                    </div>
                    <div className="text-sm text-purple-600 font-medium">
                      {expenses.length === 1 ? 'Single Expense' : 'Expense Range'}
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </>
        )}
      </div>
    </MainLayout>
  );
}