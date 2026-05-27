import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import type { Movement } from '../types';
import dayjs from 'dayjs';

interface TimeSeriesChartProps {
  data: Movement[];
}

export const TimeSeriesChart = ({ data }: TimeSeriesChartProps) => {
  const safeData = Array.isArray(data) ? data : [];
  
  const dailyData = safeData.reduce((acc, movement) => {
    const date = dayjs(movement.timestamp).format('YYYY-MM-DD');
    
    if (!acc[date]) {
      acc[date] = { date, IN: 0, OUT: 0 };
    }
    
    acc[date][movement.movementType] += movement.quantity;
    return acc;
  }, {} as Record<string, { date: string; IN: number; OUT: number }>);

  const chartData = Object.values(dailyData).sort((a, b) => 
    dayjs(a.date).unix() - dayjs(b.date).unix()
  );

  if (chartData.length === 0) {
    return (
      <div style={{ padding: 24, background: '#fff', borderRadius: 8, textAlign: 'center' }}>
        <h3 style={{ marginBottom: 16 }}>Daily Movement Trends</h3>
        <p style={{ color: '#999' }}>No data available</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24, background: '#fff', borderRadius: 8 }}>
      <h3 style={{ marginBottom: 16 }}>Daily Movement Trends</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="date" />
          <YAxis />
          <Tooltip />
          <Legend />
          <Line type="monotone" dataKey="IN" stroke="#52c41a" strokeWidth={2} />
          <Line type="monotone" dataKey="OUT" stroke="#ff4d4f" strokeWidth={2} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};
