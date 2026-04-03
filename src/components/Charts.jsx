 import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { lineData } from '../Data/mockData';

export const BalanceTrend = () => (
  <ResponsiveContainer width="100%" height={250}>
    <AreaChart data={lineData}>
      <defs>
        <linearGradient id="colorBal" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
          <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
        </linearGradient>
      </defs>
      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
      <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#9ca3af', fontSize: 12}} />
      <YAxis hide />
      <Tooltip />
      <Area type="monotone" dataKey="balance" stroke="#3b82f6" strokeWidth={3} fill="url(#colorBal)" />
    </AreaChart>
  </ResponsiveContainer>
);