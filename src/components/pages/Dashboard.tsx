'use client';

import { useExpenses } from '@/hooks/useExpenses';
import { calculateExpenseSummary } from '@/utils/analytics';
import { formatCurrency } from '@/utils/formatting';
import { exportToCSV } from '@/utils/export';
import SummaryCard from '@/components/dashboard/SummaryCard';
import CategoryChart from '@/components/dashboard/CategoryChart';
import RecentExpenses from '@/components/dashboard/RecentExpenses';
import { Button } from '@/components/ui/Button';

const Dashboard = () => {
  const { expenses, loading } = useExpenses();
  const summary = calculateExpenseSummary(expenses);

  const handleExportData = () => {
    exportToCSV(expenses);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-gray-600">Loading dashboard...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-gray-600 mt-2">
            {expenses.length === 0
              ? "Welcome to your expense tracker! Start by adding your first expense."
              : "Overview of your spending habits and financial insights"
            }
          </p>
        </div>
        <div className="flex gap-3">
          {expenses.length > 0 && (
            <Button variant="outline" onClick={handleExportData}>
              Export Data
            </Button>
          )}
          <Button onClick={() => window.location.href = '/add'}>
            Add Expense
          </Button>
        </div>
      </div>

      {expenses.length === 0 ? (
        <div className="text-center py-12 bg-white rounded-lg shadow">
          <div className="text-gray-400 text-6xl mb-6">💰</div>
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Start Tracking Your Expenses
          </h2>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Take control of your finances by tracking your daily expenses. 
            Add your first expense to see insights and analytics.
          </p>
          <div className="space-x-4">
            <Button onClick={() => window.location.href = '/add'}>
              Add Your First Expense
            </Button>
            <Button variant="outline" onClick={() => window.location.href = '/expenses'}>
              View All Expenses
            </Button>
          </div>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <SummaryCard
              title="Total Expenses"
              value={formatCurrency(summary.totalExpenses)}
              icon="💰"
              subtitle={`${summary.expenseCount} total expenses`}
            />
            
            <SummaryCard
              title="This Month"
              value={formatCurrency(summary.monthlyTotal)}
              icon="📅"
              subtitle="Current month spending"
            />
            
            <SummaryCard
              title="Average Expense"
              value={formatCurrency(summary.averageExpense)}
              icon="📊"
              subtitle="Per expense average"
            />
            
            <SummaryCard
              title="Top Category"
              value={summary.topCategory}
              icon="🏆"
              subtitle={formatCurrency(summary.categoryTotals[summary.topCategory])}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <CategoryChart
              categoryTotals={summary.categoryTotals}
              totalAmount={summary.totalExpenses}
            />
            
            <RecentExpenses expenses={expenses} />
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;