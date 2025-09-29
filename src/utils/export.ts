import { Expense } from '@/types/expense';
import { formatCurrency, formatDate } from './formatting';

export const exportToCSV = (expenses: Expense[], filename?: string): void => {
  const headers = ['Date', 'Category', 'Description', 'Amount'];
  const csvContent = [
    headers.join(','),
    ...expenses.map(expense => [
      expense.date,
      expense.category,
      `"${expense.description.replace(/"/g, '""')}"`,
      expense.amount.toString()
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    const finalFilename = filename || `expenses_${new Date().toISOString().split('T')[0]}`;
    link.setAttribute('href', url);
    link.setAttribute('download', `${finalFilename}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

export const exportToJSON = (expenses: Expense[], filename?: string): void => {
  const jsonContent = JSON.stringify(expenses, null, 2);
  const blob = new Blob([jsonContent], { type: 'application/json;charset=utf-8;' });
  const link = document.createElement('a');

  if (link.download !== undefined) {
    const url = URL.createObjectURL(blob);
    const finalFilename = filename || `expenses_${new Date().toISOString().split('T')[0]}`;
    link.setAttribute('href', url);
    link.setAttribute('download', `${finalFilename}.json`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }
};

export const exportToPDF = async (expenses: Expense[], _filename?: string): Promise<void> => {
  return new Promise((resolve) => {
    // Calculate totals
    const totalAmount = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const categoryTotals: Record<string, number> = {};

    expenses.forEach(exp => {
      categoryTotals[exp.category] = (categoryTotals[exp.category] || 0) + exp.amount;
    });

    // Create HTML content for PDF
    const htmlContent = `
      <!DOCTYPE html>
      <html>
        <head>
          <meta charset="utf-8">
          <title>Expense Report</title>
          <style>
            body {
              font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
              padding: 40px;
              color: #1f2937;
            }
            .header {
              text-align: center;
              margin-bottom: 40px;
              border-bottom: 3px solid #3b82f6;
              padding-bottom: 20px;
            }
            .header h1 {
              margin: 0;
              color: #1f2937;
              font-size: 32px;
            }
            .header p {
              margin: 10px 0 0 0;
              color: #6b7280;
              font-size: 14px;
            }
            .summary {
              display: grid;
              grid-template-columns: repeat(2, 1fr);
              gap: 20px;
              margin-bottom: 40px;
            }
            .summary-card {
              background: #f3f4f6;
              padding: 20px;
              border-radius: 8px;
              border-left: 4px solid #3b82f6;
            }
            .summary-card h3 {
              margin: 0 0 8px 0;
              font-size: 14px;
              color: #6b7280;
              text-transform: uppercase;
              font-weight: 600;
            }
            .summary-card p {
              margin: 0;
              font-size: 28px;
              font-weight: bold;
              color: #1f2937;
            }
            .category-breakdown {
              margin-bottom: 40px;
            }
            .category-breakdown h2 {
              font-size: 20px;
              margin-bottom: 16px;
              color: #1f2937;
            }
            .category-grid {
              display: grid;
              grid-template-columns: repeat(3, 1fr);
              gap: 12px;
              margin-bottom: 30px;
            }
            .category-item {
              background: white;
              border: 1px solid #e5e7eb;
              padding: 12px;
              border-radius: 6px;
            }
            .category-item strong {
              display: block;
              color: #3b82f6;
              font-size: 12px;
              margin-bottom: 4px;
            }
            .category-item span {
              font-size: 18px;
              font-weight: bold;
              color: #1f2937;
            }
            table {
              width: 100%;
              border-collapse: collapse;
              margin-top: 20px;
              background: white;
            }
            thead {
              background: #f9fafb;
            }
            th {
              padding: 12px;
              text-align: left;
              font-size: 12px;
              font-weight: 700;
              color: #6b7280;
              text-transform: uppercase;
              border-bottom: 2px solid #e5e7eb;
            }
            th:last-child {
              text-align: right;
            }
            td {
              padding: 12px;
              border-bottom: 1px solid #f3f4f6;
              font-size: 14px;
            }
            td:last-child {
              text-align: right;
              font-weight: 600;
            }
            tr:hover {
              background: #f9fafb;
            }
            .category-badge {
              display: inline-block;
              padding: 4px 8px;
              background: #dbeafe;
              color: #1e40af;
              border-radius: 4px;
              font-size: 12px;
              font-weight: 600;
            }
            .footer {
              margin-top: 40px;
              padding-top: 20px;
              border-top: 1px solid #e5e7eb;
              text-align: center;
              color: #9ca3af;
              font-size: 12px;
            }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>Expense Report</h1>
            <p>Generated on ${formatDate(new Date().toISOString())}</p>
          </div>

          <div class="summary">
            <div class="summary-card">
              <h3>Total Expenses</h3>
              <p>${formatCurrency(totalAmount)}</p>
            </div>
            <div class="summary-card">
              <h3>Number of Records</h3>
              <p>${expenses.length}</p>
            </div>
          </div>

          <div class="category-breakdown">
            <h2>Category Breakdown</h2>
            <div class="category-grid">
              ${Object.entries(categoryTotals).map(([cat, amount]) => `
                <div class="category-item">
                  <strong>${cat}</strong>
                  <span>${formatCurrency(amount)}</span>
                </div>
              `).join('')}
            </div>
          </div>

          <h2 style="font-size: 20px; margin-bottom: 16px; color: #1f2937;">Expense Details</h2>
          <table>
            <thead>
              <tr>
                <th>Date</th>
                <th>Category</th>
                <th>Description</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              ${expenses.map(expense => `
                <tr>
                  <td>${formatDate(expense.date)}</td>
                  <td><span class="category-badge">${expense.category}</span></td>
                  <td>${expense.description}</td>
                  <td>${formatCurrency(expense.amount)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="footer">
            <p>This report was generated by Expense Tracker AI</p>
          </div>
        </body>
      </html>
    `;

    // Create a blob from the HTML content
    const blob = new Blob([htmlContent], { type: 'text/html' });
    const url = URL.createObjectURL(blob);

    // Create an iframe to print
    const iframe = document.createElement('iframe');
    iframe.style.position = 'fixed';
    iframe.style.right = '0';
    iframe.style.bottom = '0';
    iframe.style.width = '0';
    iframe.style.height = '0';
    iframe.style.border = '0';
    document.body.appendChild(iframe);

    iframe.onload = () => {
      setTimeout(() => {
        if (iframe.contentWindow) {
          iframe.contentWindow.print();
        }
        setTimeout(() => {
          document.body.removeChild(iframe);
          URL.revokeObjectURL(url);
          resolve();
        }, 100);
      }, 250);
    };

    iframe.src = url;
  });
};

export const importFromJSON = (file: File): Promise<Expense[]> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const expenses = JSON.parse(content) as Expense[];

        if (!Array.isArray(expenses)) {
          throw new Error('Invalid file format');
        }

        const validatedExpenses = expenses.filter(expense =>
          expense.id &&
          expense.amount &&
          expense.category &&
          expense.description &&
          expense.date
        );

        resolve(validatedExpenses);
      } catch {
        reject(new Error('Failed to parse JSON file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read file'));
    reader.readAsText(file);
  });
};