import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function SIRTrendChart({ data = [] }) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={220}>
      <LineChart data={data}>
        <CartesianGrid stroke="#334" strokeDasharray="3 3" />
        <XAxis dataKey="t" tick={{ fill: '#fff', fontSize: 12 }} tickLine={false} />
        <YAxis tick={{ fill: '#fff', fontSize: 12 }} tickLine={false} width={40} />
        <Tooltip
          wrapperStyle={{ fontSize: 14 }}
          contentStyle={{ background: '#112', border: '1px solid #19f' }}
          labelStyle={{ color: '#19f' }}
        />
        <Legend verticalAlign="top" height={36} />

        {/* ✅ 易感者 S 曲线 */}
        <Line
          type="monotone"
          dataKey="S"
          stroke="#1ec7ff"
          strokeWidth={3}
          dot={false}
          name="易感者"
        />


        />
      </LineChart>
    </ResponsiveContainer>
  );
}
