'use client';

import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip, Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Transaction, ALL_CATEGORIES, PieType, fmt } from '@/app/types';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

const NEON = ['#00f5d4','#a78bfa','#f472b6','#fb923c','#34d399','#60a5fa','#fbbf24','#e879f9','#94a3b8'];

interface Props {
  transactions: Transaction[];
  currentMonth: Date;
}

function getLast6Months(base: Date): string[] {
  return Array.from({ length: 6 }, (_, i) => {
    const d = new Date(base.getFullYear(), base.getMonth() - 5 + i, 1);
    return d.toISOString().slice(0, 7);
  });
}

export default function StatsPage({ transactions, currentMonth }: Props) {
  const [pieType, setPieType] = useState<PieType>('expense');

  const months = getLast6Months(currentMonth);
  const incomeData = months.map(m =>
    transactions.filter(t => t.type === 'income' && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0)
  );
  const expenseData = months.map(m =>
    transactions.filter(t => t.type === 'expense' && t.date.startsWith(m)).reduce((s, t) => s + t.amount, 0)
  );

  const ym = currentMonth.toISOString().slice(0, 7);
  const monthTxs = transactions.filter(t => t.date.startsWith(ym));
  const cats = ALL_CATEGORIES[pieType];
  const nonZero = cats.map((c, i) => ({
    ...c,
    val: monthTxs.filter(t => t.type === pieType && t.category === c.name).reduce((s, t) => s + t.amount, 0),
    color: NEON[i],
  })).filter(d => d.val > 0);

  const gridColor = 'rgba(255,255,255,0.05)';
  const tickColor = '#475569';
  const fontStyle = { size: 10, family: 'inherit' } as const;

  return (
    <div className="flex flex-col gap-4 animate-fade-in">
      {/* 바 차트 */}
      <div className="glass rounded-2xl p-5">
        <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-4">Monthly Overview</p>
        <div className="h-44">
          <Bar
            data={{
              labels: months.map(m => parseInt(m.slice(5)) + '월'),
              datasets: [
                {
                  label: '수입',
                  data: incomeData,
                  backgroundColor: 'rgba(0,245,212,0.3)',
                  borderColor: '#00f5d4',
                  borderWidth: 1,
                  borderRadius: 6,
                  borderSkipped: false,
                },
                {
                  label: '지출',
                  data: expenseData,
                  backgroundColor: 'rgba(244,114,182,0.3)',
                  borderColor: '#f472b6',
                  borderWidth: 1,
                  borderRadius: 6,
                  borderSkipped: false,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: {
                  position: 'bottom',
                  labels: { color: '#475569', font: fontStyle, padding: 16, boxWidth: 10, boxHeight: 10 },
                },
                tooltip: {
                  backgroundColor: 'rgba(13,8,32,0.95)',
                  borderColor: 'rgba(255,255,255,0.1)',
                  borderWidth: 1,
                  titleColor: '#94a3b8',
                  bodyColor: '#f1f5f9',
                  callbacks: { label: ctx => '  ' + fmt(ctx.raw as number) },
                },
              },
              scales: {
                y: {
                  ticks: { callback: v => (Number(v) / 10000).toFixed(0) + '만', color: tickColor, font: fontStyle },
                  grid: { color: gridColor },
                  border: { display: false },
                },
                x: {
                  ticks: { color: tickColor, font: fontStyle },
                  grid: { display: false },
                  border: { display: false },
                },
              },
            }}
          />
        </div>
      </div>

      {/* 도넛 차트 */}
      <div className="glass rounded-2xl p-5">
        <p className="text-[10px] text-slate-500 tracking-widest uppercase mb-3">Category</p>

        {/* 탭 */}
        <div className="flex gap-2 mb-4 p-1 rounded-xl" style={{ background: 'rgba(255,255,255,0.04)' }}>
          {(['expense', 'income'] as PieType[]).map(t => (
            <button
              key={t}
              onClick={() => setPieType(t)}
              className={`flex-1 py-2 rounded-[10px] text-xs font-semibold transition-all ${
                pieType === t ? 'text-white' : 'text-slate-600'
              }`}
              style={pieType === t ? {
                background: t === 'expense' ? 'rgba(244,114,182,0.15)' : 'rgba(0,245,212,0.15)',
                border: `1px solid ${t === 'expense' ? 'rgba(244,114,182,0.3)' : 'rgba(0,245,212,0.3)'}`,
              } : {}}
            >
              {t === 'expense' ? '지출' : '수입'}
            </button>
          ))}
        </div>

        {nonZero.length === 0 ? (
          <p className="text-sm text-slate-700 text-center py-10">데이터가 없습니다.</p>
        ) : (
          <>
            <div className="h-44">
              <Doughnut
                data={{
                  labels: nonZero.map(d => d.name),
                  datasets: [{
                    data: nonZero.map(d => d.val),
                    backgroundColor: nonZero.map(d => d.color + '55'),
                    borderColor: nonZero.map(d => d.color),
                    borderWidth: 1.5,
                    hoverOffset: 8,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '70%',
                  plugins: {
                    legend: { display: false },
                    tooltip: {
                      backgroundColor: 'rgba(13,8,32,0.95)',
                      borderColor: 'rgba(255,255,255,0.1)',
                      borderWidth: 1,
                      titleColor: '#94a3b8',
                      bodyColor: '#f1f5f9',
                      callbacks: { label: ctx => '  ' + ctx.label + ': ' + fmt(ctx.raw as number) },
                    },
                  },
                }}
              />
            </div>
            <div className="flex flex-wrap gap-x-3 gap-y-2 mt-4">
              {nonZero.map(d => (
                <div key={d.name} className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-sm" style={{ background: d.color, boxShadow: `0 0 4px ${d.color}` }} />
                  <span className="text-[11px] text-slate-500">{d.icon} {d.name}</span>
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
