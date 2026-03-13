import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ReferenceLine, ResponsiveContainer, Dot } from "recharts";

export default function CRIProgressTimeline({ data, currentScore }) {
  const improvement = data.length >= 2 ? data[data.length - 1].score - data[0].score : 0;

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-bold text-sm" style={{ color: "#1e3a5f" }}>📈 CRI Progress Timeline</h3>
        {improvement > 0 && (
          <span className="px-3 py-1 rounded-full text-xs font-bold" style={{ background: "#dcfce7", color: "#16a34a" }}>
            +{improvement} Points
          </span>
        )}
      </div>
      <ResponsiveContainer width="100%" height={180}>
        <LineChart data={data} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <YAxis domain={[40, 100]} tick={{ fontSize: 11, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ borderRadius: 12, border: "1px solid #e2e8f0", fontSize: 12, boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
            formatter={(v) => [v, "CRI Score"]}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="url(#lineGrad)"
            strokeWidth={3}
            dot={<Dot r={5} fill="#f97316" stroke="white" strokeWidth={2} />}
            activeDot={{ r: 7, fill: "#f97316", stroke: "white", strokeWidth: 2 }}
          />
          <defs>
            <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#2563eb" />
              <stop offset="100%" stopColor="#f97316" />
            </linearGradient>
          </defs>
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}