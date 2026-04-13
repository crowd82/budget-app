'use client';

import { Transaction, getCatIcon, fmt } from '@/app/types';

interface Props {
  tx: Transaction;
  showDelete?: boolean;
  onDelete?: (id: number) => void;
}

export default function TransactionItem({ tx, showDelete = false, onDelete }: Props) {
  const isIncome = tx.type === 'income';
  return (
    <div className="flex items-center gap-3 py-3 border-b border-white/[0.05] last:border-none">
      <div
        className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
        style={{
          background: isIncome
            ? 'rgba(0,245,212,0.1)'
            : 'rgba(244,114,182,0.1)',
          border: `1px solid ${isIncome ? 'rgba(0,245,212,0.15)' : 'rgba(244,114,182,0.15)'}`,
        }}
      >
        {getCatIcon(tx.category)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-slate-200 truncate">{tx.desc}</p>
        <p className="text-xs text-slate-600 mt-0.5">{tx.category}</p>
      </div>
      <div className="text-right shrink-0">
        <p className={`text-sm font-bold ${isIncome ? 'text-cyan-400' : 'text-pink-400'}`}>
          {isIncome ? '+' : '−'}{fmt(tx.amount)}
        </p>
        <p className="text-[11px] text-slate-600 mt-0.5">{tx.date.slice(5).replace('-', '/')}</p>
      </div>
      {showDelete && onDelete && (
        <button
          onClick={() => onDelete(tx.id)}
          className="text-slate-700 hover:text-pink-400 transition text-xs px-1 ml-1"
        >
          ✕
        </button>
      )}
    </div>
  );
}
