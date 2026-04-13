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

  const groups: Record<string, Transaction[]> = {};
  filtered.forEach(tx => {
    if (!groups[tx.date]) groups[tx.date] = [];
    groups[tx.date].push(tx);
  });
  const sortedDates = Object.keys(groups).sort((a, b) => b.localeCompare(a));

  const FILTERS: { key: FilterType; label: string }[] = [
    { key: 'all', label: 'ALL' },
    { key: 'income', label: 'IN' },
    { key: 'expense', label: 'OUT' },
  ];

  return (
    <div className="animate-fade-in">
      {/* 필터 */}
      <div className="flex items-center gap-2 mb-5">
        <div className="flex gap-1.5 p-1 rounded-xl flex-1" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {FILTERS.map(f => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`flex-1 py-2 rounded-[9px] text-xs font-bold tracking-widest transition-all ${
                filter === f.key ? 'text-white' : 'text-slate-600'
              }`}
              style={filter === f.key ? {
                background: f.key === 'income'
                  ? 'rgba(0,245,212,0.15)'
                  : f.key === 'expense'
                  ? 'rgba(244,114,182,0.15)'
                  : 'rgba(167,139,250,0.15)',
                border: `1px solid ${
                  f.key === 'income' ? 'rgba(0,245,212,0.3)'
                  : f.key === 'expense' ? 'rgba(244,114,182,0.3)'
                  : 'rgba(167,139,250,0.3)'
                }`,
              } : {}}
            >
              {f.label}
            </button>
          ))}
        </div>
        <button
          onClick={() => { if (confirm('모든 내역을 삭제할까요?')) onClearAll(); }}
          className="text-[11px] text-slate-700 hover:text-pink-500 transition px-2"
        >
          전체 삭제
        </button>
      </div>

      {/* 내역 */}
      {sortedDates.length === 0 ? (
        <p className="text-sm text-slate-700 text-center py-16">내역이 없습니다.</p>
      ) : (
        sortedDates.map(date => {
          const [, m, d] = date.split('-');
          const daySum = groups[date].reduce((s, t) =>
            t.type === 'income' ? s + t.amount : s - t.amount, 0
          );
          return (
            <div key={date} className="mb-3">
              <div className="flex justify-between items-center px-1 mb-2">
                <span className="text-[11px] text-slate-600 tracking-wide">
                  {parseInt(m)}월 {parseInt(d)}일
                </span>
                <span className={`text-xs font-bold ${daySum >= 0 ? 'text-cyan-400' : 'text-pink-400'}`}>
                  {daySum >= 0 ? '+' : ''}{fmt(Math.abs(daySum))}
                </span>
              </div>
              <div className="glass rounded-2xl px-4">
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
