'use client';

import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionType } from '@/app/types';

const STORAGE_KEY = 'budget_transactions';

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) setTransactions(JSON.parse(stored));
  }, []);

  const save = useCallback((txs: Transaction[]) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(txs));
    setTransactions(txs);
  }, []);

  const addTransaction = useCallback((
    type: TransactionType,
    desc: string,
    amount: number,
    category: string,
    date: string
  ) => {
    const tx: Transaction = { id: Date.now(), type, desc, amount, category, date };
    setTransactions(prev => {
      const next = [tx, ...prev];
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const deleteTransaction = useCallback((id: number) => {
    setTransactions(prev => {
      const next = prev.filter(t => t.id !== id);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const clearAll = useCallback(() => {
    save([]);
  }, [save]);

  const getMonthTx = useCallback((ym: string) => {
    return transactions.filter(t => t.date.startsWith(ym));
  }, [transactions]);

  return { transactions, addTransaction, deleteTransaction, clearAll, getMonthTx };
}
