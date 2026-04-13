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
  const catData = EXPENSE_CATEGORIES.map((cat, i) => ({
    ...cat,
    color: CHART_COLORS[i],
    sum: txs.filter(t => t.type === 'expense' && t.category === cat.name)
           .reduce((s, t) => s + t.amount, 0),
  })).filter(d => d.sum > 0).sort((a, b) => b.sum - a.sum).slice(0, 5);

  const recent = txs.slice(0, 5);
  const savingRate = income > 0 ? Math.max(0, Math.round((income - expense) / income * 100)) : 0;

  return (
    <div className="animate-fade-in">
      {/* 벤토 그리드 — 상단 카드 */}
      <div className="grid grid-cols-2 gap-3 mb-4">
        {/* 수입 카드 */}
        <div className="glass rounded-2xl p-4" style={{ border: '1px solid rgba(0,245,212,0.12)' }}>
          <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-2">Income</p>
          <p className="text-lg font-black text-cyan-400 leading-tight">{fmt(income)}</p>
          <div className="mt-2 w-8 h-0.5 rounded-full" style={{ background: 'linear-gradient(90deg,#00f5d4,transparent)' }} />
        </div>
        {/* 지출 카드 */}
        <div className="glass rounded-2xl p-4" style={{ border: '1px solid rgba(244,114,182,0.12)' }}>
          <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-2">Expense</p>
          <p className="text-lg font-black text-pink-400 leading-tight">{fmt(expense)}</p>
          <div className="mt-2 w-8 h-0.5 rounded-full" style={{ background: 'linear-gradient(90deg,#f472b6,transparent)' }} />
        </div>
      </div>

      {/* 저축률 카드 */}
      <div className="glass rounded-2xl p-4 mb-4" style={{ border: '1px solid rgba(167,139,250,0.12)' }}>
        <div className="flex justify-between items-center mb-3">
          <p className="text-[10px] text-slate-500 tracking-widest uppercase">Saving Rate</p>
          <p className="text-2xl font-black" style={{
            background: 'linear-gradient(135deg,#a78bfa,#00f5d4)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}>{savingRate}%</p>
        </div>
        <div className="h-1.5 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
          <div
            className="h-full rounded-full transition-all duration-700"
            style={{
              width: `${savingRate}%`,
              background: 'linear-gradient(90deg, #a78bfa, #00f5d4)',
              boxShadow: '0 0 10px rgba(0,245,212,0.4)',
            }}
          />
        </div>
      </div>

      {/* 지출 카테고리 */}
      <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-3">Spending</p>
      {catData.length === 0 ? (
        <p className="text-sm text-slate-700 text-center py-5">지출 내역이 없습니다.</p>
      ) : (
        <div className="glass rounded-2xl p-4 mb-4 flex flex-col gap-4">
          {catData.map((cat, idx) => {
            const pct = expense ? Math.round(cat.sum / expense * 100) : 0;
            const neonColors = ['#00f5d4','#a78bfa','#f472b6','#fb923c','#34d399'];
            const color = neonColors[idx] ?? cat.color;
            return (
              <div key={cat.name}>
                <div className="flex justify-between items-center mb-2">
                  <div className="flex items-center gap-2">
                    <span className="text-base">{cat.icon}</span>
                    <span className="text-sm text-slate-300">{cat.name}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold" style={{ color }}>{pct}%</span>
                    <span className="text-xs text-slate-500">{fmt(cat.sum)}</span>
                  </div>
                </div>
                <div className="h-1 rounded-full overflow-hidden" style={{ background: 'rgba(255,255,255,0.06)' }}>
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${pct}%`,
                      background: color,
                      boxShadow: `0 0 8px ${color}88`,
                      transition: 'width 0.6s cubic-bezier(0.34,1.56,0.64,1)',
                    }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* 최근 거래 */}
      <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-3">Recent</p>
      {recent.length === 0 ? (
        <p className="text-sm text-slate-700 text-center py-8">내역이 없습니다.</p>
      ) : (
        <div className="glass rounded-2xl px-4">
          {recent.map(tx => (
            <TransactionItem key={tx.id} tx={tx} showDelete={false} />
          ))}
        </div>
      )}
    </div>
  );
}
