import React, { useMemo } from "react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, Trophy, Zap, BookOpen } from "lucide-react";

function getReadiness(cri) {
  if (cri >= 88) return "placement_ready";
  if (cri >= 75) return "almost_ready";
  return "needs_improvement";
}

export default function TrainingImpactPanel({ students, criReports }) {
  // Build per-student: first report (baseline) and latest report
  const studentMap = useMemo(() => {
    const map = {}; // user_id → { baseline, latest }
    criReports.forEach(r => {
      const uid = r.user_id;
      if (!map[uid]) map[uid] = { reports: [] };
      map[uid].reports.push(r);
    });
    // Sort each student's reports by attempt_number
    Object.values(map).forEach(d => {
      d.reports.sort((a, b) => (a.attempt_number || 0) - (b.attempt_number || 0));
      d.baseline = d.reports[0];
      d.latest = d.reports[d.reports.length - 1];
    });
    return map;
  }, [criReports]);

  // Per-college aggregation
  const collegeData = useMemo(() => {
    const colleges = {};
    students.forEach(s => {
      const uid = s.user_id || s.id || s.email;
      const college = s.college || "Unknown";
      const data = studentMap[uid];
      if (!data) return;
      if (!colleges[college]) colleges[college] = { name: college, baselines: [], latests: [] };
      colleges[college].baselines.push(data.baseline?.overall_cri || 0);
      colleges[college].latests.push(data.latest?.overall_cri || 0);
    });
    return Object.values(colleges).map(c => {
      const avgBefore = c.baselines.length ? Math.round(c.baselines.reduce((a, b) => a + b, 0) / c.baselines.length) : 0;
      const avgAfter = c.latests.length ? Math.round(c.latests.reduce((a, b) => a + b, 0) / c.latests.length) : 0;
      const readyBefore = c.baselines.filter(v => v >= 88).length;
      const readyAfter = c.latests.filter(v => v >= 88).length;
      return { name: c.name.length > 18 ? c.name.slice(0, 16) + "…" : c.name, fullName: c.name, avgBefore, avgAfter, improvement: avgAfter - avgBefore, readyBefore, readyAfter, total: c.baselines.length };
    }).sort((a, b) => b.improvement - a.improvement);
  }, [students, studentMap]);

  // Overall stats
  const allStudentsWithBoth = Object.values(studentMap).filter(d => d.baseline && d.latest && d.baseline !== d.latest);
  const avgImprovementOverall = allStudentsWithBoth.length
    ? Math.round(allStudentsWithBoth.reduce((sum, d) => sum + ((d.latest?.overall_cri || 0) - (d.baseline?.overall_cri || 0)), 0) / allStudentsWithBoth.length)
    : 0;
  const placementReadyBefore = Object.values(studentMap).filter(d => (d.baseline?.overall_cri || 0) >= 88).length;
  const placementReadyAfter = Object.values(studentMap).filter(d => (d.latest?.overall_cri || 0) >= 88).length;

  const chartData = collegeData.slice(0, 8);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: "linear-gradient(135deg, #eff6ff, #dbeafe)" }}>
          <TrendingUp size={18} style={{ color: "#2563eb" }} />
        </div>
        <div>
          <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>Training Impact Analytics</h3>
          <p className="text-xs" style={{ color: "#94a3b8" }}>CRI Before vs After Training — per college</p>
        </div>
      </div>

      {/* Summary KPIs */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {[
          { label: "Avg CRI Improvement", value: `+${avgImprovementOverall}%`, color: "#16a34a", icon: "📈" },
          { label: "Students Tracked", value: Object.keys(studentMap).length, color: "#2563eb", icon: "👥" },
          { label: "Placement Ready Before", value: placementReadyBefore, color: "#f97316", icon: "🎯" },
          { label: "Placement Ready After", value: placementReadyAfter, color: "#16a34a", icon: "🏆" },
        ].map(({ label, value, color, icon }) => (
          <div key={label} className="bg-white rounded-2xl p-4 text-center shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
            <p className="text-xl mb-1">{icon}</p>
            <p className="text-2xl font-black" style={{ color }}>{value}</p>
            <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>{label}</p>
          </div>
        ))}
      </div>

      {/* Bar Chart: Before vs After per college */}
      {chartData.length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <p className="font-black text-sm mb-4" style={{ color: "#1e3a5f" }}>Avg CRI Before vs After by College</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 4, right: 4, left: -20, bottom: 0 }} barGap={3}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <YAxis domain={[0, 100]} tick={{ fontSize: 9, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }}
                  formatter={(val, name) => [val + "%", name]}
                  labelFormatter={(label, payload) => payload?.[0]?.payload?.fullName || label}
                />
                <Bar dataKey="avgBefore" name="Before Training" fill="#e2e8f0" radius={[4, 4, 0, 0]} />
                <Bar dataKey="avgAfter" name="After Training" fill="#2563eb" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="flex items-center gap-4 mt-2">
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "#e2e8f0" }} /><span className="text-xs" style={{ color: "#64748b" }}>Before Training</span></div>
            <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded" style={{ background: "#2563eb" }} /><span className="text-xs" style={{ color: "#64748b" }}>After Training</span></div>
          </div>
        </div>
      )}

      {/* College-level table */}
      {collegeData.length > 0 && (
        <div className="bg-white rounded-2xl overflow-hidden shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="px-5 py-3 border-b" style={{ borderColor: "#f1f5f9", background: "#f8fafc" }}>
            <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>College Training Impact Breakdown</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr style={{ background: "#f8fafc", color: "#94a3b8" }}>
                  {["College", "Students", "Avg CRI Before", "Avg CRI After", "Improvement", "Ready Before", "Ready After"].map(h => (
                    <th key={h} className="px-4 py-3 text-left font-semibold">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {collegeData.map((c, i) => (
                  <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9" }}>
                    <td className="px-4 py-3 font-semibold" style={{ color: "#1e3a5f" }}>{c.fullName}</td>
                    <td className="px-4 py-3" style={{ color: "#64748b" }}>{c.total}</td>
                    <td className="px-4 py-3 font-bold" style={{ color: "#94a3b8" }}>{c.avgBefore}%</td>
                    <td className="px-4 py-3 font-bold" style={{ color: "#2563eb" }}>{c.avgAfter}%</td>
                    <td className="px-4 py-3">
                      <span className="px-2 py-0.5 rounded-full font-black"
                        style={{ background: c.improvement > 0 ? "#f0fdf4" : "#fef2f2", color: c.improvement > 0 ? "#16a34a" : "#dc2626" }}>
                        {c.improvement > 0 ? "+" : ""}{c.improvement}%
                      </span>
                    </td>
                    <td className="px-4 py-3" style={{ color: "#64748b" }}>{c.readyBefore}</td>
                    <td className="px-4 py-3">
                      <span className="font-black" style={{ color: c.readyAfter > c.readyBefore ? "#16a34a" : "#64748b" }}>
                        {c.readyAfter} {c.readyAfter > c.readyBefore && `(+${c.readyAfter - c.readyBefore})`}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Readiness Status Distribution */}
      {Object.keys(studentMap).length > 0 && (
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <p className="font-black text-sm mb-4" style={{ color: "#1e3a5f" }}>📊 Readiness Status Distribution</p>
          <div className="grid grid-cols-3 gap-3">
            {[
              { label: "Placement Ready", emoji: "🏆", icon: Trophy, color: "#16a34a", bg: "#f0fdf4", border: "#86efac",
                count: Object.values(studentMap).filter(d => (d.latest?.overall_cri || 0) >= 88).length,
                threshold: "CRI ≥ 88" },
              { label: "Almost Ready", emoji: "⚡", icon: Zap, color: "#f97316", bg: "#fff7ed", border: "#fed7aa",
                count: Object.values(studentMap).filter(d => { const c = d.latest?.overall_cri || 0; return c >= 75 && c < 88; }).length,
                threshold: "CRI 75–87" },
              { label: "Needs Improvement", emoji: "📚", icon: BookOpen, color: "#dc2626", bg: "#fef2f2", border: "#fecaca",
                count: Object.values(studentMap).filter(d => (d.latest?.overall_cri || 0) < 75).length,
                threshold: "CRI < 75" },
            ].map(({ label, emoji, color, bg, border, count, threshold }) => (
              <div key={label} className="rounded-2xl p-4 text-center" style={{ background: bg, border: `1.5px solid ${border}` }}>
                <p className="text-2xl mb-1">{emoji}</p>
                <p className="text-3xl font-black" style={{ color }}>{count}</p>
                <p className="text-xs font-bold mt-1" style={{ color }}>{label}</p>
                <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>{threshold}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {collegeData.length === 0 && (
        <div className="bg-white rounded-2xl p-10 text-center" style={{ border: "1px solid #e2e8f0" }}>
          <p className="text-3xl mb-3">📊</p>
          <p className="font-bold text-sm" style={{ color: "#64748b" }}>No training impact data yet</p>
          <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>Students need to complete modules and retake diagnosis</p>
        </div>
      )}
    </div>
  );
}