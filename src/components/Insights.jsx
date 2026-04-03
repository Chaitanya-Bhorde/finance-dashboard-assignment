 import React from 'react';
import { useDashboard } from '../context/DashboardContext';
import { Lightbulb } from 'lucide-react';

const Insights = () => {
  const { filteredTransactions } = useDashboard();
  const expenses = filteredTransactions.filter(t => t.type === 'expense');
  const highest = expenses.length > 0 ? expenses.reduce((prev, curr) => (prev.amount > curr.amount) ? prev : curr) : null;

  return (
    <div className="bg-blue-50 p-6 rounded-[2rem] border border-blue-100">
      <div className="flex items-center gap-2 mb-4 text-blue-700">
        <Lightbulb size={20} /> <h3 className="font-black italic">Smart Insights</h3>
      </div>
      <ul className="space-y-3 text-sm text-blue-800 font-medium">
        {highest && <li>• Highest spending: <span className="font-black">{highest.category}</span> (${highest.amount})</li>}
        <li>• You are 12% under budget this week.</li>
      </ul>
    </div>
  );
};

export default Insights;