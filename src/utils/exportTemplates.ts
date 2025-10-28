import { ExportTemplate } from '@/types/cloudExport';

export const EXPORT_TEMPLATES: ExportTemplate[] = [
  {
    id: 'tax-report',
    name: 'Tax Report',
    type: 'tax-report',
    description: 'Comprehensive report formatted for tax filing with deductible expenses highlighted',
    icon: '📋',
    fields: ['date', 'category', 'description', 'amount', 'receipt', 'tax_category'],
    format: 'pdf',
    includeSummary: true,
    includeCharts: true,
    customizable: true,
  },
  {
    id: 'monthly-summary',
    name: 'Monthly Summary',
    type: 'monthly-summary',
    description: 'Monthly overview with spending trends and category breakdowns',
    icon: '📊',
    fields: ['month', 'category', 'total_spent', 'transaction_count', 'average'],
    format: 'xlsx',
    includeSummary: true,
    includeCharts: true,
    customizable: true,
  },
  {
    id: 'category-analysis',
    name: 'Category Analysis',
    type: 'category-analysis',
    description: 'Deep dive into spending patterns by category with insights',
    icon: '🎯',
    fields: ['category', 'total', 'percentage', 'trend', 'top_expenses'],
    format: 'pdf',
    includeSummary: true,
    includeCharts: true,
    customizable: true,
  },
  {
    id: 'budget-report',
    name: 'Budget Report',
    type: 'budget-report',
    description: 'Compare actual spending against budget targets',
    icon: '💰',
    fields: ['category', 'budget', 'actual', 'variance', 'status'],
    format: 'xlsx',
    includeSummary: true,
    includeCharts: true,
    customizable: true,
  },
  {
    id: 'year-end-summary',
    name: 'Year-End Summary',
    type: 'year-end-summary',
    description: 'Annual financial overview with year-over-year comparisons',
    icon: '🎆',
    fields: ['month', 'total', 'category_breakdown', 'trends', 'highlights'],
    format: 'pdf',
    includeSummary: true,
    includeCharts: true,
    customizable: true,
  },
  {
    id: 'expense-detail',
    name: 'Detailed Export',
    type: 'expense-detail',
    description: 'Complete expense list with all transaction details',
    icon: '📝',
    fields: ['date', 'category', 'description', 'amount', 'payment_method', 'notes'],
    format: 'csv',
    includeSummary: false,
    includeCharts: false,
    customizable: true,
  },
];

export const getTemplateById = (id: string): ExportTemplate | undefined => {
  return EXPORT_TEMPLATES.find(template => template.id === id);
};

export const getTemplatesByFormat = (format: string): ExportTemplate[] => {
  return EXPORT_TEMPLATES.filter(template => template.format === format);
};
