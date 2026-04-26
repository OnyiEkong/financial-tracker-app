import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { getExpensesByCategory } from '../utils/calculations';

// Warm palette aligned with the app's amber/stone theme
const COLORS = [
  '#8B6F47', '#d97706', '#b45309', '#92400e',
  '#a16207', '#ca8a04', '#d4522a', '#c2410c',
];

function CustomTooltip({ active, payload }) {
  if (active && payload && payload.length) {
    const { name, value } = payload[0];
    return (
      <div className="bg-white border border-stone-200 rounded-xl shadow-md px-3 py-2 text-xs">
        <p className="font-semibold text-stone-700">{name}</p>
        <p className="text-stone-500 mt-0.5">
          {new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(value)}
        </p>
      </div>
    );
  }
  return null;
}

export default function CategoryChart({ transactions }) {
  const data = getExpensesByCategory(transactions);

  if (data.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 h-48 text-center">
        <span className="text-4xl opacity-25" aria-hidden="true">🥧</span>
        <p className="text-stone-400 text-sm">
          No expense data yet — add some expenses to see the breakdown.
        </p>
      </div>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="45%"
          outerRadius={90}
          innerRadius={30}
          paddingAngle={2}
          dataKey="value"
        >
          {data.map((_, i) => (
            <Cell
              key={i}
              fill={COLORS[i % COLORS.length]}
              stroke="white"
              strokeWidth={2}
            />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend
          iconType="circle"
          iconSize={8}
          formatter={(value) => (
            <span style={{ fontSize: '12px', color: '#57534e' }}>{value}</span>
          )}
        />
      </PieChart>
    </ResponsiveContainer>
  );
}
