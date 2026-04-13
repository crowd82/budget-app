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

  return (
    <div className="bg-gradient-to-br from-[#1a237e] to-[#3182f6] text-white pt-12 pb-20 px-6">
      {/* 월 네비게이션 */}
      <div className="flex items-center justify-center gap-4 mb-7">
        <button
          onClick={onPrev}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition flex items-center justify-center text-lg"
        >
          ‹
        </button>
        <span className="text-sm font-semibold opacity-90">{monthLabel}</span>
        <button
          onClick={onNext}
          className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 transition flex items-center justify-center text-lg"
        >
          ›
        </button>
      </div>

      {/* 잔액 */}
      <div className="text-center">
        <p className="text-xs opacity-70 mb-1">이번 달 잔액</p>
        <p className="text-4xl font-extrabold tracking-tight">{fmt(balance)}</p>
        <div className="flex justify-center gap-5 mt-4">
          <div className="flex items-center gap-1.5 text-sm opacity-85">
            <span className="w-2 h-2 rounded-full bg-emerald-300 inline-block" />
            {fmt(income)} 수입
          </div>
          <div className="flex items-center gap-1.5 text-sm opacity-85">
            <span className="w-2 h-2 rounded-full bg-red-300 inline-block" />
            {fmt(expense)} 지출
          </div>
        </div>
      </div>
    </div>
  );
}
