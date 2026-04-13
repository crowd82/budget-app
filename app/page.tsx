'use client';

import { useState } from 'react';
import { PageType } from '@/app/types';
import { useTransactions } from '@/app/hooks/useTransactions';
import Header from '@/app/components/Header';
import BottomNav from '@/app/components/BottomNav';
import AddModal from '@/app/components/AddModal';
import HomePage from '@/app/components/HomePage';
import StatsPage from '@/app/components/StatsPage';
import HistoryPage from '@/app/components/HistoryPage';

export default function Page() {
  const [page, setPage] = useState<PageType>('home');
  const [modalOpen, setModalOpen] = useState(false);
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const { transactions, addTransaction, deleteTransaction, clearAll, getMonthTx } = useTransactions();

  const ym = currentMonth.toISOString().slice(0, 7);
  const monthTxs = getMonthTx(ym);
  const income = monthTxs.filter(t => t.type === 'income').reduce((s, t) => s + t.amount, 0);
  const expense = monthTxs.filter(t => t.type === 'expense').reduce((s, t) => s + t.amount, 0);
  const monthLabel = `${currentMonth.getFullYear()}년 ${currentMonth.getMonth() + 1}월`;

  function changeMonth(dir: number) {
    setCurrentMonth(d => new Date(d.getFullYear(), d.getMonth() + dir, 1));
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <Header
        monthLabel={monthLabel}
        income={income}
        expense={expense}
        onPrev={() => changeMonth(-1)}
        onNext={() => changeMonth(1)}
      />

      <div className="-mt-9 bg-white rounded-t-3xl px-4 pt-5 pb-24 min-h-[60vh]">
        {page === 'home' && (
          <HomePage txs={monthTxs} income={income} expense={expense} onDelete={deleteTransaction} />
        )}
        {page === 'stats' && (
          <StatsPage transactions={transactions} currentMonth={currentMonth} />
        )}
        {page === 'history' && (
          <HistoryPage txs={monthTxs} onDelete={deleteTransaction} onClearAll={clearAll} />
        )}
      </div>

      {/* FAB */}
      <button
        onClick={() => setModalOpen(true)}
        className="fixed bottom-20 right-4 w-[52px] h-[52px] bg-blue-500 hover:bg-blue-600 text-white rounded-full shadow-lg shadow-blue-300 text-2xl flex items-center justify-center z-50 transition"
        aria-label="내역 추가"
      >
        ＋
      </button>

      <BottomNav current={page} onChange={setPage} />
      <AddModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={addTransaction} />
    </div>
  );
}
