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
      className="fixed inset-0 z-[200] flex items-end justify-center"
      style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="w-full max-w-[420px] animate-slide-up"
        style={{
          background: 'rgba(13,8,32,0.95)',
          backdropFilter: 'blur(40px)',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          borderRadius: '28px 28px 0 0',
          padding: '24px 20px 48px',
        }}
      >
        {/* 핸들 */}
        <div className="w-10 h-1 rounded-full bg-white/10 mx-auto mb-6" />
        <h2 className="text-base font-bold text-center mb-5 text-white tracking-wide">
          새 내역 추가
        </h2>

        {/* 수입/지출 토글 */}
        <div className="flex gap-2 mb-5 p-1 rounded-2xl" style={{ background: 'rgba(255,255,255,0.05)' }}>
          {(['income', 'expense'] as TransactionType[]).map(t => {
            const active = type === t;
            const isIncome = t === 'income';
            return (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-1 py-3 rounded-xl text-sm font-semibold transition-all ${
                  active
                    ? isIncome
                      ? 'text-cyan-300'
                      : 'text-pink-300'
                    : 'text-slate-600'
                }`}
                style={active ? {
                  background: isIncome
                    ? 'rgba(0,245,212,0.12)'
                    : 'rgba(244,114,182,0.12)',
                  border: `1px solid ${isIncome ? 'rgba(0,245,212,0.25)' : 'rgba(244,114,182,0.25)'}`,
                } : {}}
              >
                {t === 'income' ? '+ 수입' : '− 지출'}
              </button>
            );
          })}
        </div>

        {/* 입력 필드 */}
        <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 tracking-widest uppercase">항목</label>
        <input
          className="dark-input mb-4"
          placeholder="예: 월급, 점심식사"
          value={desc}
          onChange={e => setDesc(e.target.value)}
        />

        <div className="flex gap-3 mb-4">
          <div className="flex-1">
            <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 tracking-widest uppercase">금액</label>
            <input
              type="number"
              inputMode="numeric"
              className="dark-input"
              placeholder="0"
              value={amount}
              onChange={e => setAmount(e.target.value)}
            />
          </div>
          <div className="flex-1">
            <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 tracking-widest uppercase">카테고리</label>
            <select
              className="dark-input"
              value={category}
              onChange={e => setCategory(e.target.value)}
            >
              {ALL_CATEGORIES[type].map(c => (
                <option key={c.name} value={c.name}>{c.icon} {c.name}</option>
              ))}
            </select>
          </div>
        </div>

        <label className="block text-[11px] font-semibold text-slate-500 mb-1.5 tracking-widest uppercase">날짜</label>
        <input
          type="date"
          className="dark-input mb-6"
          value={date}
          onChange={e => setDate(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full py-4 rounded-2xl font-bold text-sm text-[#080812] tracking-wide transition-all active:scale-[0.98]"
          style={{
            background: 'linear-gradient(135deg, #00f5d4 0%, #a78bfa 100%)',
            boxShadow: '0 0 24px rgba(0,245,212,0.25)',
          }}
        >
          추가하기
        </button>
      </div>
    </div>
  );
}
