'use client';

import { useState } from 'react';
import { useExpenses } from '@/hooks/useExpenses';
import { calculateExpenseSummary } from '@/utils/analytics';
import { formatCurrency } from '@/utils/formatting';
import SummaryCard from '@/components/dashboard/SummaryCard';
import CategoryChart from '@/components/dashboard/CategoryChart';
import RecentExpenses from '@/components/dashboard/RecentExpenses';
import { Button } from '@/components/ui/Button';
import { ExportModal } from '@/components/export/ExportModal';

const Dashboard = () => {
  const { expenses, loading } = useExpenses();
  const summary = calculateExpenseSummary(expenses);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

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
            <Button
              variant="outline"
              onClick={() => setIsExportModalOpen(true)}
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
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

      <ExportModal
        expenses={expenses}
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
      />
    </div>
  );
};

export default Dashboard;