'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';

interface Transaction {
  id: string;
  amount: number;
  description: string;
  category: string;
  date: string;
  type: 'income' | 'expense';
}

interface FinanceWidgetProps {
  widget: any;
  userId: string;
}

export default function FinanceWidget({ widget, userId }: FinanceWidgetProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [balance, setBalance] = useState(0);
  const [newTransaction, setNewTransaction] = useState({
    amount: '',
    description: '',
    category: 'Other',
    type: 'expense'
  });
  const supabase = createClient();

  useEffect(() => {
    fetchTransactions();
  }, []);

  const fetchTransactions = async () => {
    try {
      const { data, error } = await supabase
        .from('transactions')
        .select('*')
        .eq('user_id', userId)
        .order('date', { ascending: false });

      if (error) throw error;
      setTransactions(data || []);
      calculateBalance(data || []);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const calculateBalance = (transactions: Transaction[]) => {
    const total = transactions.reduce((sum, transaction) => {
      return transaction.type === 'income' 
        ? sum + transaction.amount 
        : sum - transaction.amount;
    }, 0);
    setBalance(total);
  };

  const addTransaction = async () => {
    if (!newTransaction.amount || !newTransaction.description) return;

    try {
      const { data, error } = await supabase
        .from('transactions')
        .insert([
          { 
            ...newTransaction,
            amount: parseFloat(newTransaction.amount),
            user_id: userId,
            date: new Date().toISOString()
          }
        ])
        .select()
        .single();

      if (error) throw error;
      setTransactions([data, ...transactions]);
      calculateBalance([data, ...transactions]);
      setNewTransaction({
        amount: '',
        description: '',
        category: 'Other',
        type: 'expense'
      });
    } catch (error) {
      console.error('Error adding transaction:', error);
    }
  };

  const income = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);

  const expenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);

  return (
    <div className="finance-widget h-full flex flex-col">
      <div className="financial-overview mb-4 p-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg text-white">
        <h3 className="text-lg font-semibold mb-2">Financial Overview</h3>
        <div className="grid grid-cols-3 gap-4">
          <div className="text-center">
            <div className="text-sm">Balance</div>
            <div className="text-xl font-bold">${balance.toFixed(2)}</div>
          </div>
          <div className="text-center">
            <div className="text-sm">Income</div>
            <div className="text-xl font-bold text-green-300">${income.toFixed(2)}</div>
          </div>
          <div className="text-center">
            <div className="text-sm">Expenses</div>
            <div className="text-xl font-bold text-red-300">${expenses.toFixed(2)}</div>
          </div>
        </div>
      </div>

      <div className="add-transaction mb-4">
        <div className="grid grid-cols-2 gap-2 mb-2">
          <input
            type="number"
            placeholder="Amount"
            value={newTransaction.amount}
            onChange={(e) => setNewTransaction({...newTransaction, amount: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={newTransaction.type}
            onChange={(e) => setNewTransaction({...newTransaction, type: e.target.value as 'income' | 'expense'})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="expense">Expense</option>
            <option value="income">Income</option>
          </select>
        </div>
        <div className="grid grid-cols-2 gap-2 mb-2">
          <input
            type="text"
            placeholder="Description"
            value={newTransaction.description}
            onChange={(e) => setNewTransaction({...newTransaction, description: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <select
            value={newTransaction.category}
            onChange={(e) => setNewTransaction({...newTransaction, category: e.target.value})}
            className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Food">Food</option>
            <option value="Transport">Transport</option>
            <option value="Entertainment">Entertainment</option>
            <option value="Utilities">Utilities</option>
            <option value="Other">Other</option>
          </select>
        </div>
        <button 
          onClick={addTransaction}
          className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
        >
          Add Transaction
        </button>
      </div>

      <div className="recent-transactions flex-1 overflow-auto">
        <h4 className="font-medium text-gray-700 mb-2">Recent Transactions</h4>
        <div className="space-y-2">
          {transactions.slice(0, 5).map(transaction => (
            <div key={transaction.id} className="p-3 bg-white rounded-lg border border-gray-200">
              <div className="flex justify-between items-center">
                <div>
                  <div className="font-medium text-gray-800">{transaction.description}</div>
                  <div className="text-xs text-gray-600">{transaction.category}</div>
                </div>
                <div className={`font-bold ${
                  transaction.type === 'income' ? 'text-green-600' : 'text-red-600'
                }`}>
                  {transaction.type === 'income' ? '+' : '-'}${transaction.amount.toFixed(2)}
                </div>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(transaction.date).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}