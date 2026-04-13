'use client';

import { useState } from 'react';
import { Transaction, FilterType, fmt } from '@/app/types';
import TransactionItem from './TransactionItem';

interface Props {
  txs: Transaction[];
  onDelete: (id: number) => void;
  onClearAll: () => void;
}

export default function HistoryPage({ txs, onDelete, onClearAll }: Props) {
  const [filter, setFilter] = useState<FilterType>('all');

  const filtered = filter === 'all' ? txs : txs.filter(t => t.type === filter);

  // 날짜별 그룹핑
  const groups: Record<string, Transaction[]> = {};
  filtered.forEach(tx => {
    if (!groups[tx.date]) groups[tx.date] = [];
    groups[tx.date].push(tx);
  });
  const sortedDates = Object.keys(groups).sort((a, b) => b.localeCompare(a));

  const FILTERS: { key: FilterType; label: string }[] = [
    { key: 'all', label: '전체' },
    { key: 'income', label: '수입' },
    { key: 'expense', label: '지출' },
  ];

  return (
    <div>
      {/* 필터 */}
      <div className="flex gap-2 mb-4 overflow-x-auto pb-1">
        {FILTERS.map(f => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`px-4 py-1.5 rounded-full border text-sm whitespace-nowrap transition-all
              ${filter === f.key
                ? 'bg-blue-500 border-blue-500 text-white font-semibold'
                : 'bg-white border-gray-200 text-gray-500'}`}
          >
            {f.label}
          </button>
        ))}
        <button
          onClick={() => { if (confirm('모든 내역을 삭제할까요?')) onClearAll(); }}
          className="ml-auto text-xs text-gray-300 underline whitespace-nowrap px-1"
        >
          전체 삭제
        </button>
      </div>

      {/* 내역 */}
      {sortedDates.length === 0 ? (
        <p className="text-sm text-gray-300 text-center py-16">내역이 없습니다.</p>
      ) : (
        sortedDates.map(date => {
          const [, m, d] = date.split('-');
          const daySum = groups[date].reduce((s, t) =>
            t.type === 'income' ? s + t.amount : s - t.amount, 0
          );
          return (
            <div key={date} className="mb-2">
              <div className="flex justify-between items-center py-2 px-1">
                <span className="text-xs font-semibold text-gray-400">
                  {parseInt(m)}월 {parseInt(d)}일
                </span>
                <span className={`text-xs font-bold ${daySum >= 0 ? 'text-emerald-600' : 'text-red-500'}`}>
                  {daySum >= 0 ? '+' : ''}{fmt(Math.abs(daySum))}
                </span>
              </div>
              <div className="bg-white rounded-2xl px-4 shadow-sm">
                {groups[date].map(tx => (
                  <TransactionItem key={tx.id} tx={tx} showDelete onDelete={onDelete} />
                ))}
              </div>
            </div>
          );
        })
      )}
    </div>
  );
}
