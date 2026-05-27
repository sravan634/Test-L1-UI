import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import type { Movement } from '../types';

interface MovementPieChartProps {
  data: Movement[];
}

export const MovementPieChart = ({ data }: MovementPieChartProps) => {
  const safeData = Array.isArray(data) ? data : [];
  
  const inTotal = safeData
    .filter(m => m.movementType === 'IN')
    .reduce((sum, m) => sum + m.quantity, 0);
  
  const outTotal = safeData
    .filter(m => m.movementType === 'OUT')
    .reduce((sum, m) => sum + m.quantity, 0);

  const chartData = [
    { name: 'IN', value: inTotal, color: '#52c41a' },
    { name: 'OUT', value: outTotal, color: '#ff4d4f' },
  ];

  if (inTotal === 0 && outTotal === 0) {
    return (
      <div style={{ padding: 24, background: '#fff', borderRadius: 8, textAlign: 'center' }}>
        <h3 style={{ marginBottom: 16 }}>Movement Distribution</h3>
        <p style={{ color: '#999' }}>No data available</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
      <h3 style={{ marginBottom: 16 }}>Movement Distribution</h3>
      <ResponsiveContainer width="100%" height={300}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            outerRadius={80}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.color} />
            ))}
          </Pie>
          <Tooltip />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
};
