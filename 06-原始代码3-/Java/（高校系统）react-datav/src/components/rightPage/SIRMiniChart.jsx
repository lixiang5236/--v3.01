import React from 'react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend
} from 'recharts';

export default function SIRMiniChart({ data = [] }) {
  if (!data.length) return null;

  return (
    <ResponsiveContainer width="100%" height={250}>
      <LineChart
        data={data}
        margin={{ top: 50, right: 20, bottom: 20, left: 150 }}  // ✅ 增加 left margin
      >
        <CartesianGrid stroke="#334" strokeDasharray="3 3" />
        <XAxis dataKey="t" tick={{ fill: '#fff', fontSize: 12 }} tickLine={false} />
        <YAxis
          tick={{ fill: '#fff', fontSize: 12 }}
          tickLine={false}
          width={60}                     // ✅ 增大 Y 轴宽度
        />
        <Tooltip
          wrapperStyle={{ fontSize: 14 }}
          contentStyle={{ background: '#112', border: '1px solid #19f' }}
          labelStyle={{ color: '#19f' }}
        />
        <Legend verticalAlign="top" height={36} />
        <Line
          type="monotone"
          dataKey="I"
          stroke="#ff5f5f"
          strokeWidth={3}
          dot={false}
          name="感染者"
        />
      </LineChart>
    </ResponsiveContainer>


  );
}
