import React from "react";

export default function StatCard({ icon: Icon, label, value, sub, color = "#6366f1", trend }) {
  return (
    <div className="glass rounded-2xl p-5 card-hover flex items-start gap-4">
      <div className="rounded-xl p-3 flex-shrink-0" style={{ background: `${color}20` }}>
        <Icon size={20} style={{ color }} />
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-gray-500 mb-1">{label}</p>
        <p className="text-2xl font-bold text-white">{value}</p>
        {sub && <p className="text-xs mt-1" style={{ color: trend === "up" ? "#10b981" : trend === "down" ? "#ef4444" : "#8b8bac" }}>{sub}</p>}
      </div>
    </div>
  );
}