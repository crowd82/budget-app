'use client';

import { useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale, LinearScale, BarElement,
  ArcElement, Tooltip, Legend,
} from 'chart.js';
import { Bar, Doughnut } from 'react-chartjs-2';
import { Transaction, ALL_CATEGORIES, CHART_COLORS, PieType, fmt } from '@/app/types';

ChartJS.register(CategoryScale, LinearScale, BarElement, ArcElement, Tooltip, Legend);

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
  const pieData = cats.map(c =>
    monthTxs.filter(t => t.type === pieType && t.category === c.name).reduce((s, t) => s + t.amount, 0)
  );
  const nonZero = cats.map((c, i) => ({ ...c, val: pieData[i], color: CHART_COLORS[i] })).filter(d => d.val > 0);

  return (
    <div className="flex flex-col gap-4">
      {/* 바 차트 */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-bold text-gray-800 mb-4">월별 수입 · 지출</p>
        <div className="h-48">
          <Bar
            data={{
              labels: months.map(m => parseInt(m.slice(5)) + '월'),
              datasets: [
                {
                  label: '수입',
                  data: incomeData,
                  backgroundColor: '#a7f3d0',
                  borderRadius: 6,
                  borderSkipped: false,
                },
                {
                  label: '지출',
                  data: expenseData,
                  backgroundColor: '#fca5a5',
                  borderRadius: 6,
                  borderSkipped: false,
                },
              ],
            }}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { position: 'bottom', labels: { font: { size: 11 }, padding: 12 } },
                tooltip: { callbacks: { label: ctx => ' ' + fmt(ctx.raw as number) } },
              },
              scales: {
                y: {
                  ticks: { callback: v => '₩' + (Number(v) / 10000).toFixed(0) + '만', font: { size: 10 } },
                  grid: { color: '#f5f5f5' },
                },
                x: { grid: { display: false }, ticks: { font: { size: 11 } } },
              },
            }}
          />
        </div>
      </div>

      {/* 도넛 차트 */}
      <div className="bg-white rounded-2xl p-5 shadow-sm">
        <p className="text-sm font-bold text-gray-800 mb-3">카테고리 분석</p>
        <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
          {(['expense', 'income'] as PieType[]).map(t => (
            <button
              key={t}
              onClick={() => setPieType(t)}
              className={`flex-1 py-2 rounded-[9px] text-xs font-semibold transition-all
                ${pieType === t ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400'}`}
            >
              {t === 'expense' ? '지출' : '수입'}
            </button>
          ))}
        </div>

        {nonZero.length === 0 ? (
          <p className="text-sm text-gray-300 text-center py-10">데이터가 없습니다.</p>
        ) : (
          <>
            <div className="h-44">
              <Doughnut
                data={{
                  labels: nonZero.map(d => d.name),
                  datasets: [{
                    data: nonZero.map(d => d.val),
                    backgroundColor: nonZero.map(d => d.color),
                    borderWidth: 3,
                    borderColor: '#fff',
                    hoverOffset: 6,
                  }],
                }}
                options={{
                  responsive: true,
                  maintainAspectRatio: false,
                  cutout: '68%',
                  plugins: {
                    legend: { display: false },
                    tooltip: { callbacks: { label: ctx => ' ' + ctx.label + ': ' + fmt(ctx.raw as number) } },
                  },
                }}
              />
            </div>
            <div className="flex flex-wrap gap-x-4 gap-y-2 mt-4">
              {nonZero.map(d => (
                <div key={d.name} className="flex items-center gap-1.5 text-xs text-gray-500">
                  <div className="w-2.5 h-2.5 rounded-sm" style={{ background: d.color }} />
                  {d.icon} {d.name}
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
