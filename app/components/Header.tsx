'use client';

import { fmt } from '@/app/types';

interface HeaderProps {
  monthLabel: string;
  income: number;
  expense: number;
  onPrev: () => void;
  onNext: () => void;
}

export default function Header({ monthLabel, income, expense, onPrev, onNext }: HeaderProps) {
  const balance = income - expense;
  const isPositive = balance >= 0;

  return (
    <div className="relative px-5 pt-12 pb-16 overflow-hidden">
      {/* 배경 그라디언트 */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#0d0820] to-transparent pointer-events-none" />

      {/* 월 네비 */}
      <div className="relative flex items-center justify-center gap-4 mb-8">
        <button
          onClick={onPrev}
          className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition text-lg"
        >
          ‹
        </button>
        <span className="text-sm font-medium text-slate-300 tracking-widest uppercase">
          {monthLabel}
        </span>
        <button
          onClick={onNext}
          className="w-8 h-8 rounded-full glass flex items-center justify-center text-slate-400 hover:text-white transition text-lg"
        >
          ›
        </button>
      </div>

      {/* 잔액 */}
      <div className="relative text-center">
        <p className="text-xs text-slate-500 mb-2 tracking-widest uppercase">Balance</p>
        <p className={`text-5xl font-black tracking-tight mb-1 ${isPositive ? 'gradient-text' : 'gradient-text-warm'}`}>
          {fmt(balance)}
        </p>
        {isPositive && (
          <div className="absolute left-1/2 -translate-x-1/2 bottom-0 w-32 h-8 bg-cyan-400/10 blur-2xl rounded-full" />
        )}

        {/* 수입/지출 칩 */}
        <div className="flex justify-center gap-3 mt-5">
          <div className="glass rounded-2xl px-4 py-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 shadow-[0_0_6px_2px_rgba(0,245,212,0.6)]" />
            <span className="text-xs text-slate-300">{fmt(income)}</span>
            <span className="text-[10px] text-slate-500">수입</span>
          </div>
          <div className="glass rounded-2xl px-4 py-2 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-pink-400 shadow-[0_0_6px_2px_rgba(244,114,182,0.6)]" />
            <span className="text-xs text-slate-300">{fmt(expense)}</span>
            <span className="text-[10px] text-slate-500">지출</span>
          </div>
        </div>
      </div>
    </div>
  );
}
