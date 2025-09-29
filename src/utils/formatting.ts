import { CURRENCY_SYMBOL } from './constants';

export const formatCurrency = (amount: number): string => {
  return `${CURRENCY_SYMBOL}${amount.toFixed(2)}`;
};

export const formatDate = (dateString: string): string => {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
};

export const formatDateForInput = (date: Date = new Date()): string => {
  return date.toISOString().split('T')[0];
};

export const parseAmount = (value: string): number => {
  const cleaned = value.replace(/[^0-9.-]/g, '');
  const parsed = parseFloat(cleaned);
  return isNaN(parsed) ? 0 : Math.max(0, Math.round(parsed * 100) / 100);
};

export const validateAmount = (value: string): boolean => {
  const amount = parseAmount(value);
  return amount > 0 && amount <= 999999.99;
};

export const generateId = (): string => {
  return `expense_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};