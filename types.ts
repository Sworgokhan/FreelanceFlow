
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'BDT';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  label: string;
}

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', symbol: '$', label: 'US Dollar' },
  { code: 'EUR', symbol: '€', label: 'Euro' },
  { code: 'GBP', symbol: '£', label: 'British Pound' },
  { code: 'BDT', symbol: '৳', label: 'Bangla Taka' },
];

export interface Earning {
  id: string;
  amount: number;
  date: string; // ISO format
  note: string;
}

export interface MonthlyData {
  month: string; // e.g., "Jan 2024"
  total: number;
  earnings: Earning[];
  sortKey: string; // e.g., "2024-01"
}
