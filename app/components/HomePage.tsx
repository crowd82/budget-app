'use client';

import { Transaction, EXPENSE_CATEGORIES, CHART_COLORS, fmt } from '@/app/types';
import TransactionItem from './TransactionItem';

interface Props {
  txs: Transaction[];
  income: number;
  expense: number;
  onDelete: (id: number) => void;
}

export default function HomePage({ txs, income, expense, onDelete }: Props) {
  // 지출 카테고리 집계
  const catData = EXPENSE_CATEGORIES.map((cat, i) => ({
    ...cat,
    color: CHART_COLORS[i],
    sum: txs.filter(t => t.type === 'expense' && t.category === cat.name).reduce((s, t) => s + t.amount, 0),
  })).filter(d => d.sum > 0).sort((a, b) => b.sum - a.sum).slice(0, 5);

  const recent = txs.slice(0, 5);

  return (
    <div>
      {/* 요약 카드 */}
      <div className="flex gap-3 mb-5">
        <div className="flex-1 bg-emerald-50 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1.5">💰 수입</p>
          <p className="text-lg font-bold text-emerald-700">{fmt(income)}</p>
        </div>
        <div className="flex-1 bg-red-50 rounded-2xl p-4">
          <p className="text-xs text-gray-500 mb-1.5">💸 지출</p>
          <p className="text-lg font-bold text-red-500">{fmt(expense)}</p>
        </div>
      </div>

      {/* 지출 카테고리 */}
      <p className="text-sm font-bold text-gray-800 mb-3">지출 카테고리</p>
      {catData.length === 0 ? (
        <p className="text-sm text-gray-300 text-center py-5">지출 내역이 없습니다.</p>
      ) : (
        <div className="flex flex-col gap-3.5 mb-6">
          {catData.map(cat => {
            const pct = expense ? Math.round(cat.sum / expense * 100) : 0;
            return (
              <div key={cat.name}>
                <div className="flex justify-between items-center mb-1.5">
                  <div className="flex items-center gap-2 text-sm">
                    <div className="w-7 h-7 rounded-lg flex items-center justify-center text-base"
                      style={{ background: cat.color + '22' }}>
                      {cat.icon}
                    </div>
                    {cat.name}
                  </div>
                  <div className="text-sm font-semibold text-gray-400">
                    {fmt(cat.sum)}{' '}
                    <span className="text-xs text-gray-300">{pct}%</span>
                  </div>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${pct}%`, background: cat.color }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 최근 거래 */}
      <p className="text-sm font-bold text-gray-800 mb-1">최근 거래</p>
      {recent.length === 0 ? (
        <p className="text-sm text-gray-300 text-center py-8">내역이 없습니다.</p>
      ) : (
        <div>
          {recent.map(tx => (
            <TransactionItem key={tx.id} tx={tx} showDelete={false} onDelete={onDelete} />
          ))}
        </div>
      )}
    </div>
  );
}
