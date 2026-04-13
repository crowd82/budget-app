export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: number;
  type: TransactionType;
  desc: string;
  amount: number;
  category: string;
  date: string; // YYYY-MM-DD
}

export type PageType = 'home' | 'stats' | 'history';
export type PieType = 'income' | 'expense';
export type FilterType = 'all' | 'income' | 'expense';

export interface CategoryDef {
  name: string;
  icon: string;
}

export const INCOME_CATEGORIES: CategoryDef[] = [
  { name: '급여', icon: '💼' },
  { name: '부업', icon: '💻' },
  { name: '용돈', icon: '🎁' },
  { name: '투자수익', icon: '📈' },
  { name: '환급', icon: '💳' },
  { name: '기타수입', icon: '📦' },
];

export const EXPENSE_CATEGORIES: CategoryDef[] = [
  { name: '식비', icon: '🍔' },
  { name: '교통', icon: '🚌' },
  { name: '쇼핑', icon: '🛍' },
  { name: '주거/공과금', icon: '🏠' },
  { name: '의료', icon: '💊' },
  { name: '문화/여가', icon: '🎬' },
  { name: '통신', icon: '📱' },
  { name: '교육', icon: '📚' },
  { name: '기타지출', icon: '📦' },
];

export const ALL_CATEGORIES = {
  income: INCOME_CATEGORIES,
  expense: EXPENSE_CATEGORIES,
};

export const CHART_COLORS = [
  '#3182f6', '#05c072', '#f04452', '#f5a623',
  '#9b59b6', '#1abc9c', '#e67e22', '#e91e63', '#607d8b',
];

export function getCatIcon(name: string): string {
  const all = [...INCOME_CATEGORIES, ...EXPENSE_CATEGORIES];
  return all.find(c => c.name === name)?.icon ?? '📦';
}

export function fmt(n: number): string {
  return '₩' + n.toLocaleString('ko-KR');
}
