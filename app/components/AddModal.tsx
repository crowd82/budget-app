'use client';

import { useState, useEffect } from 'react';
import { TransactionType, ALL_CATEGORIES } from '@/app/types';

interface AddModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (type: TransactionType, desc: string, amount: number, category: string, date: string) => void;
}

export default function AddModal({ open, onClose, onAdd }: AddModalProps) {
  const [type, setType] = useState<TransactionType>('income');
  const [desc, setDesc] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState(ALL_CATEGORIES.income[0].name);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    setCategory(ALL_CATEGORIES[type][0].name);
  }, [type]);

  function handleSubmit() {
    const amt = parseInt(amount);
    if (!desc.trim() || !amt || amt <= 0) {
      alert('항목과 금액을 입력해주세요.');
      return;
    }
    onAdd(type, desc.trim(), amt, category, date);
    setDesc('');
    setAmount('');
    onClose();
  }

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 bg-black/45 z-[200] flex items-end justify-center"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="bg-white rounded-t-3xl p-6 w-full max-w-[420px] pb-10 animate-slide-up">
        {/* 핸들 */}
        <div className="w-10 h-1 rounded-full bg-gray-200 mx-auto mb-5" />
        <h2 className="text-lg font-bold text-center mb-5">내역 추가</h2>

        {/* 수입/지출 토글 */}
        <div className="flex bg-gray-100 rounded-xl p-1 mb-4">
          {(['income', 'expense'] as TransactionType[]).map(t => (
            <button
              key={t}
              onClick={() => setType(t)}
              className={`flex-1 py-2.5 rounded-[9px] text-sm font-semibold transition-all
                ${type === t
                  ? t === 'income'
                    ? 'bg-white text-emerald-600 shadow-sm'
                    : 'bg-white text-red-500 shadow-sm'
                  : 'text-gray-400'}`}
            >
              {t === 'income' ? '수입' : '지출'}
            </button>
          ))}
        </div>

        {/* 항목 */}
        <label className="block text-xs font-semibold text-gray-400 mb-1.5">항목</label>
        <input
          className="w-full border border-gray-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-blue-400 mb-3"
          placeholder="예: 월급, 점심식사"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />

        <div className="flex gap-2.5 mb-3">
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-400 mb-1.5">금액 (원)</label>
            <input
              type="number"
              inputMode="numeric"
              className="w-full border border-gray-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-blue-400"
              placeholder="0"
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label className="block text-xs font-semibold text-gray-400 mb-1.5">카테고리</label>
            <select
              className="w-full border border-gray-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-blue-400 bg-white"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {ALL_CATEGORIES[type].map(c => (
                <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>
        </div>

        {/* 날짜 */}
        <label className="block text-xs font-semibold text-gray-400 mb-1.5">날짜</label>
        <input
          type="date"
          className="w-full border border-gray-200 rounded-xl px-3.5 py-3 text-sm outline-none focus:border-blue-400 mb-5"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-4 rounded-xl text-base transition"
        >
          추가하기
        </button>
      </div>
    </div>
  );
}
