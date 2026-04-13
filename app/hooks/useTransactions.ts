'use client';

import { useState, useEffect, useCallback } from 'react';
import { Transaction, TransactionType } from '@/app/types';
import { supabase } from '@/lib/supabase';

type DbRow = {
  id: number;
  type: TransactionType;
  description: string;
  amount: number;
  category: string;
  date: string;
};

function rowToTx(row: DbRow): Transaction {
  return {
    id: row.id,
    type: row.type,
    desc: row.description,
    amount: row.amount,
    category: row.category,
    date: row.date,
  };
}

export function useTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  useEffect(() => {
    supabase
      .from('transactions')
      .select('*')
      .order('created_at', { ascending: false })
      .then(({ data }) => {
        if (data) setTransactions((data as DbRow[]).map(rowToTx));
      });
  }, []);

  const addTransaction = useCallback(async (
    type: TransactionType,
    desc: string,
    amount: number,
    category: string,
    date: string
  ) => {
    const { data, error } = await supabase
      .from('transactions')
      .insert({ type, description: desc, amount, category, date })
      .select()
      .single();

    if (!error && data) {
      setTransactions(prev => [rowToTx(data as DbRow), ...prev]);
    }
  }, []);

  const deleteTransaction = useCallback(async (id: number) => {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .eq('id', id);

    if (!error) {
      setTransactions(prev => prev.filter(t => t.id !== id));
    }
  }, []);

  const clearAll = useCallback(async () => {
    const { error } = await supabase
      .from('transactions')
      .delete()
      .neq('id', 0);

    if (!error) {
      setTransactions([]);
    }
  }, []);

  const getMonthTx = useCallback((ym: string) => {
    return transactions.filter(t => t.date.startsWith(ym));
  }, [transactions]);

  return { transactions, addTransaction, deleteTransaction, clearAll, getMonthTx };
}
