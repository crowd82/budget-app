'use client';

import { Transaction, getCatIcon, fmt } from '@/app/types';

interface Props {
  tx: Transaction;
  showDelete?: boolean;
  onDelete?: (id: number) => void;
}

export default function TransactionItem({ tx, showDelete = false, onDelete }: Props) {
  return (
    <div className="flex items-center gap-3 py-3 border-b border-gray-50 last:border-none">
      <div className={`w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0
        ${tx.type === 'income' ? 'bg-emerald-50' : 'bg-red-50'}`}>
        {getCatIcon(tx.category)}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-gray-800 truncate">{tx.desc}</p>
        <p className="text-xs text-gray-400 mt-0.5">{tx.category}</p>
      </div>
      <div className="text-right shrink-0">
        <p className={`text-sm font-bold ${tx.type === 'income' ? 'text-emerald-600' : 'text-red-500'}`}>
          {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount)}
        </p>
        <p className="text-xs text-gray-300 mt-0.5">{tx.date.slice(5).replace('-', '/')}</p>
      </div>
      {showDelete && onDelete && (
        <button
          onClick={() => onDelete(tx.id)}
          className="text-gray-300 hover:text-red-400 transition text-sm px-1 ml-1"
        >
          ✕
        </button>
      )}
    </div>
  );
}
