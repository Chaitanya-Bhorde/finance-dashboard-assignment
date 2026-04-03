 import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

const DashboardContext = createContext();

export const DashboardProvider = ({ children }) => {
  const [role, setRole] = useState(() => localStorage.getItem('userRole') || 'admin');
  const [searchTerm, setSearchTerm] = useState('');
  
  const [transactions] = useState([
    { id: 1, date: '2026-03-25', amount: 4500, category: 'Salary', type: 'income' },
    { id: 2, date: '2026-03-26', amount: 200, category: 'Food', type: 'expense' },
    { id: 3, date: '2026-03-28', amount: 1200, category: 'Rent', type: 'expense' },
    { id: 4, date: '2026-03-30', amount: 150, category: 'Entertainment', type: 'expense' },
    { id: 5, date: '2026-04-01', amount: 3000, category: 'Freelance', type: 'income' },
    { id: 6, date: '2026-04-02', amount: 80, category: 'Transport', type: 'expense' },
  ]);

  useEffect(() => {
    localStorage.setItem('userRole', role);
  }, [role]);

  const filteredTransactions = useMemo(() => {
    return transactions.filter(t => 
      t.category.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [transactions, searchTerm]);

  const stats = useMemo(() => {
    const income = transactions.filter(t => t.type === 'income').reduce((a, b) => a + b.amount, 0);
    const expenses = transactions.filter(t => t.type === 'expense').reduce((a, b) => a + b.amount, 0);
    return { balance: income - expenses, income, expenses };
  }, [transactions]);

  const insights = useMemo(() => {
    const expenseMap = {};
    transactions.filter(t => t.type === 'expense').forEach(t => {
      expenseMap[t.category] = (expenseMap[t.category] || 0) + t.amount;
    });
    const highest = Object.keys(expenseMap).reduce((a, b) => expenseMap[a] > expenseMap[b] ? a : b, 'None');
    return { highestCategory: highest, totalCount: transactions.length };
  }, [transactions]);

  return (
    <DashboardContext.Provider value={{ role, setRole, filteredTransactions, searchTerm, setSearchTerm, stats, insights }}>
      {children}
    </DashboardContext.Provider>
  );
};

export const useDashboard = () => useContext(DashboardContext);