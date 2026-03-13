import React from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceLine, Area, AreaChart } from "recharts";
import { TrendingUp } from "lucide-react";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  const val = payload[0].value;
  const readiness = val >= 88 ? "Placement Ready" : val >= 75 ? "Almost Ready" : "Needs Improvement";
  const color = val >= 88 ? "#16a34a" : val >= 75 ? "#f97316" : "#dc2626";
  return (
    <div className="rounded-xl px-4 py-3 shadow-lg text-xs space-y-1"
      style={{ background: "white", border: "1px solid #e2e8f0", minWidth: 140 }}>
      <p className="font-black" style={{ color: "#1e3a5f" }}>{label}</p>
      <p className="font-bold text-base" style={{ color: "#2563eb" }}>CRI: {val}%</p>
      <span className="px-2 py-0.5 rounded-full font-semibold text-xs"
        style={{ background: `${color}15`, color }}>{readiness}</span>
    </div>
  );
};

export default function CRIGrowthChart({ criReports }) {
  if (!criReports || criReports.length === 0) return null;

  // Build chart data oldest → newest
  const sorted = [...criReports].reverse();
  const data = sorted.map((r, i) => ({
    label: i === 0 ? "Baseline" : r.module_completed ? `After ${r.module_completed.charAt(0).toUpperCase() + r.module_completed.slice(1)}` : `Diagnosis ${i + 1}`,
    cri: Math.round(r.overall_cri || 0),
    attempt: r.attempt_number || i + 1,
  }));

  const firstCRI = data[0]?.cri ?? 0;
  const latestCRI = data[data.length - 1]?.cri ?? 0;
  const totalGain = latestCRI - firstCRI;

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4" style={{ border: "1px solid #e2e8f0" }}>
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)" }}>
            <TrendingUp size={18} style={{ color: "#2563eb" }} />
          </div>
          <div>
            <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>CRI Growth Chart</h3>
            <p className="text-xs" style={{ color: "#94a3b8" }}>Career readiness over time</p>
          </div>
        </div>
        {totalGain > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 rounded-xl"
            style={{ background: "#f0fdf4", border: "1px solid #86efac" }}>
            <TrendingUp size={14} style={{ color: "#16a34a" }} />
            <span className="font-black text-sm" style={{ color: "#16a34a" }}>+{totalGain}% Total Growth</span>
          </div>
        )}
      </div>

      {data.length === 1 ? (
        <div className="flex flex-col items-center justify-center py-8 space-y-2">
          <div className="text-4xl font-black" style={{ color: "#2563eb" }}>{data[0].cri}%</div>
          <p className="text-sm" style={{ color: "#94a3b8" }}>Complete more modules &amp; retake diagnosis to see growth</p>
        </div>
      ) : (
        <div className="h-52">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="criGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563eb" stopOpacity={0.15} />
                  <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis domain={[Math.max(0, firstCRI - 15), 100]} tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <ReferenceLine y={88} stroke="#16a34a" strokeDasharray="4 3" label={{ value: "Ready", position: "right", fontSize: 9, fill: "#16a34a" }} />
              <ReferenceLine y={75} stroke="#f97316" strokeDasharray="4 3" label={{ value: "Almost", position: "right", fontSize: 9, fill: "#f97316" }} />
              <Area type="monotone" dataKey="cri" stroke="#2563eb" strokeWidth={2.5} fill="url(#criGradient)"
                dot={{ r: 5, fill: "#2563eb", strokeWidth: 2, stroke: "white" }}
                activeDot={{ r: 7, fill: "#f97316", strokeWidth: 2, stroke: "white" }} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Legend */}
      <div className="flex items-center gap-4 flex-wrap pt-1">
        {[["#16a34a", "Placement Ready (≥88)"], ["#f97316", "Almost Ready (75–87)"], ["#dc2626", "Needs Improvement (<75)"]].map(([color, label]) => (
          <div key={label} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: color }} />
            <span className="text-xs" style={{ color: "#64748b" }}>{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}