import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard, Users, GraduationCap, Radar, ClipboardList, BookOpen,
  BarChart3, Brain, Bell, Settings, Search, Mail, LogOut,
  TrendingUp, TrendingDown, MoreHorizontal, DollarSign, Edit2, Save, X
} from "lucide-react";
import PlacementDashboard from "@/components/admin/PlacementDashboard";
import TrainingImpactPanel from "@/components/admin/TrainingImpactPanel";
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend
} from "recharts";

const SUPER_ADMIN_EMAIL = "contact@metadamen.com";

const NAV_ITEMS = [
  { label: "Dashboard", icon: LayoutDashboard, id: "dashboard" },
  { label: "Users", icon: Users, id: "users" },
  { label: "Colleges", icon: GraduationCap, id: "colleges" },
  { label: "Talent Radar", icon: Radar, id: "talent" },
  { label: "Training Impact", icon: TrendingUp, id: "training_impact" },
  { label: "Tests", icon: ClipboardList, id: "tests" },
  { label: "Courses", icon: BookOpen, id: "courses" },
  { label: "Analytics", icon: BarChart3, id: "analytics" },
  { label: "AI Insights", icon: Brain, id: "insights" },
  { label: "Notifications", icon: Bell, id: "notifications" },
  { label: "Settings", icon: Settings, id: "settings" },
];

const USER_GROWTH_DATA = [
  { month: "Jan", totalUsers: 4200, activeUsers: 2800 },
  { month: "Feb", totalUsers: 5800, activeUsers: 3600 },
  { month: "Mar", totalUsers: 7200, activeUsers: 4400 },
  { month: "Apr", totalUsers: 8900, activeUsers: 5600 },
  { month: "May", totalUsers: 10500, activeUsers: 6800 },
  { month: "Jun", totalUsers: 11800, activeUsers: 7900 },
  { month: "Jul", totalUsers: 12480, activeUsers: 8500 },
];

const CRI_DISTRIBUTION_DATA = [
  { range: "20–40", count: 120 },
  { range: "40–60", count: 890 },
  { range: "60–80", count: 2100 },
  { range: "80–100", count: 3400 },
];

const ENGAGEMENT_DATA = [
  { month: "Jan", tests: 340, courses: 210 },
  { month: "Feb", tests: 520, courses: 380 },
  { month: "Mar", tests: 680, courses: 490 },
  { month: "Apr", tests: 890, courses: 620 },
  { month: "May", tests: 1100, courses: 780 },
  { month: "Jun", tests: 1340, courses: 920 },
];

const TOP_TALENT = [
  { name: "Arjun Sharma", cri: 81, growth: 18, college: "IIT Roorkee", score: 78, avatar: "A" },
  { name: "Priya Singh", cri: 78, growth: 15, college: "NIT Silchar", score: 74, avatar: "P" },
  { name: "Rahul Das", cri: 76, growth: 12, college: "AEC Guwahati", score: 73, avatar: "R" },
];

const POWER_USERS = [
  { name: "Rahul Sharma", college: "IIT Guwahati", time: "14h", tests: 9, cri: 78 },
  { name: "Priya Kumar", college: "NIT Silchar", time: "12h", tests: 7, cri: 74 },
  { name: "Ankit Verma", college: "BITS Mesra", time: "11h", tests: 8, cri: 71 },
];

const COLLEGE_PERFORMANCE = [
  { name: "NIT Meghalaya", enrolled: 320, active: 210, avgCri: 64 },
  { name: "Assam Eng. College", enrolled: 210, active: 145, avgCri: 58 },
  { name: "IIT Guwahati", enrolled: 180, active: 160, avgCri: 72 },
];

const SKILL_GAPS = [
  { skill: "Quantitative Aptitude", pct: 62, color: "#f97316" },
  { skill: "Logical Reasoning", pct: 48, color: "#dc2626" },
  { skill: "Verbal Ability", pct: 71, color: "#2563eb" },
  { skill: "Technical Skills", pct: 55, color: "#7c3aed" },
];

const COURSE_PERFORMANCE = [
  { name: "Aptitude Mastery", enrolled: 980, completion: 64 },
  { name: "AI Basics", enrolled: 420, completion: 38 },
  { name: "DSA Fundamentals", enrolled: 560, completion: 52 },
];

const MODULE_PRICES = [
  { id: "aptitude", name: "Aptitude Mastery", price: 999, desc: "Full aptitude curriculum + mock tests" },
  { id: "technical", name: "Technical Hub", price: 1499, desc: "DSA, OS, DBMS, Networks, OOP, SQL, C" },
  { id: "aria", name: "ARIA Interview AI", price: 799, desc: "AI-powered mock interview sessions" },
  { id: "full", name: "Complete Career OS", price: 2999, desc: "All modules bundled — best value" },
];

export default function AdminDashboard() {
  const [activeNav, setActiveNav] = useState("dashboard");
  const [authUser, setAuthUser] = useState(null);
  const [students, setStudents] = useState([]);
  const [criReports, setCriReports] = useState([]);
  const [totalStudents, setTotalStudents] = useState(12480);
  const [prices, setPrices] = useState(MODULE_PRICES);
  const [editingPrice, setEditingPrice] = useState(null);
  const [editVal, setEditVal] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    if (raw) {
      const u = JSON.parse(raw);
      // Guard: only super admin can access this page
      if (u.role !== "super_admin" && u.email !== SUPER_ADMIN_EMAIL) {
        window.location.href = createPageUrl("Landing");
        return;
      }
      setAuthUser(u);
    } else {
      window.location.href = createPageUrl("Landing");
    }
    // Load real student + CRI data
    base44.entities.Student.list().then(list => {
      if (list && list.length > 0) setTotalStudents(prev => Math.max(prev, list.length));
      setStudents(list || []);
    }).catch(() => {});
    base44.entities.CRIReport.list().then(list => {
      setCriReports(list || []);
    }).catch(() => {});
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("base44_access_token");
    localStorage.removeItem("token");
    window.location.href = createPageUrl("Landing");
  };

  const savePrice = (id) => {
    const val = parseInt(editVal);
    if (!isNaN(val) && val > 0) {
      setPrices(prev => prev.map(p => p.id === id ? { ...p, price: val } : p));
    }
    setEditingPrice(null);
    setEditVal("");
  };

  const StatCard = ({ label, value, sub, trend, color = "#2563eb" }) => (
    <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
      <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: "#94a3b8" }}>{label}</p>
      <div className="flex items-end justify-between mt-2">
        <p className="text-3xl font-black" style={{ color: "#1e3a5f" }}>{value}</p>
        {trend && (
          <span className="flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full"
            style={{ background: trend > 0 ? "#dcfce7" : "#fee2e2", color: trend > 0 ? "#16a34a" : "#dc2626" }}>
            {trend > 0 ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
            {trend > 0 ? "+" : ""}{trend}
          </span>
        )}
      </div>
      {sub && <p className="text-xs mt-1" style={{ color: "#94a3b8" }}>{sub}</p>}
      {/* Mini sparkline area */}
      <div className="mt-3 h-10 rounded-lg overflow-hidden opacity-30" style={{ background: `linear-gradient(135deg, ${color}30, ${color}10)` }} />
    </div>
  );

  const renderDashboard = () => (
    <div className="space-y-5">
      {/* Stats Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Students" value={totalStudents.toLocaleString()} trend={218} color="#2563eb" />
        <StatCard label="New Signups Today" value="218" trend={12} color="#f97316" />
        <StatCard label="Active Users Today" value="3,120" trend={45} color="#16a34a" />
        <StatCard label="Avg CRI Score" value="62.4" sub="+3.1 this week" trend={3.1} color="#7c3aed" />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* User Growth */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>User Growth</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <LineChart data={USER_GROWTH_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
              <Legend iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
              <Line type="monotone" dataKey="totalUsers" stroke="#2563eb" strokeWidth={2.5} dot={false} name="Total Users" />
              <Line type="monotone" dataKey="activeUsers" stroke="#16a34a" strokeWidth={2.5} dot={false} name="Active Users" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* CRI Distribution */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>CRI Distribution</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <ResponsiveContainer width="100%" height={180}>
            <BarChart data={CRI_DISTRIBUTION_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="range" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
              <Bar dataKey="count" fill="#2563eb" radius={[6, 6, 0, 0]} name="Students" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Engagement + Top Talent */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Platform Engagement */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Platform Engagement</h3>
              <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>⏱ Avg Session: 32 min</p>
            </div>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={ENGAGEMENT_DATA}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 10, fill: "#94a3b8" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "12px", border: "1px solid #e2e8f0", fontSize: "11px" }} />
              <Bar dataKey="tests" fill="#2563eb" radius={[4, 4, 0, 0]} name="Tests Completed" />
              <Bar dataKey="courses" fill="#16a34a" radius={[4, 4, 0, 0]} name="Courses Started" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Top Talent Radar */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Top Talent Radar</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <div className="space-y-3">
            {TOP_TALENT.map((t, i) => (
              <div key={i} className="flex items-center gap-3 p-2 rounded-xl" style={{ background: "#f8fafc" }}>
                <div className="w-9 h-9 rounded-full flex items-center justify-center font-black text-sm text-white flex-shrink-0"
                  style={{ background: `linear-gradient(135deg, ${["#f97316", "#2563eb", "#7c3aed"][i]}, ${["#ea580c", "#1d4ed8", "#6d28d9"][i]})` }}>
                  {t.avatar}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-xs truncate" style={{ color: "#1e3a5f" }}>{t.name}</p>
                  <p className="text-xs" style={{ color: "#94a3b8" }}>{t.college}</p>
                </div>
                <div className="text-center">
                  <span className="font-black text-sm" style={{ color: "#1e3a5f" }}>{t.cri}</span>
                  <span className="text-xs ml-1 font-bold" style={{ color: "#16a34a" }}>+{t.growth}</span>
                </div>
                <div className="text-right">
                  <span className="font-black text-sm" style={{ color: "#64748b" }}>{t.score}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Power Users + College Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Power Users */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Power Users</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ color: "#94a3b8" }}>
                <th className="text-left pb-2 font-semibold">Student</th>
                <th className="text-left pb-2 font-semibold">College</th>
                <th className="text-center pb-2 font-semibold">Time</th>
                <th className="text-center pb-2 font-semibold">Tests</th>
                <th className="text-center pb-2 font-semibold">CRI</th>
              </tr>
            </thead>
            <tbody>
              {POWER_USERS.map((u, i) => (
                <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9" }}>
                  <td className="py-2.5 font-bold" style={{ color: "#2563eb" }}>{u.name}</td>
                  <td className="py-2.5" style={{ color: "#64748b" }}>{u.college}</td>
                  <td className="py-2.5 text-center font-semibold" style={{ color: "#1e3a5f" }}>{u.time}</td>
                  <td className="py-2.5 text-center font-semibold" style={{ color: "#1e3a5f" }}>{u.tests}</td>
                  <td className="py-2.5 text-center">
                    <span className="font-black px-2 py-0.5 rounded-full text-white text-xs"
                      style={{ background: u.cri >= 75 ? "#16a34a" : "#f97316" }}>{u.cri}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* College Performance */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>College Performance</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <table className="w-full text-xs">
            <thead>
              <tr style={{ color: "#94a3b8" }}>
                <th className="text-left pb-2 font-semibold">College</th>
                <th className="text-center pb-2 font-semibold">Enrolled</th>
                <th className="text-center pb-2 font-semibold">Active</th>
                <th className="text-center pb-2 font-semibold">Avg CRI</th>
              </tr>
            </thead>
            <tbody>
              {COLLEGE_PERFORMANCE.map((c, i) => (
                <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9" }}>
                  <td className="py-2.5 font-semibold" style={{ color: "#1e3a5f" }}>{c.name}</td>
                  <td className="py-2.5 text-center" style={{ color: "#64748b" }}>{c.enrolled}</td>
                  <td className="py-2.5 text-center" style={{ color: "#64748b" }}>{c.active}</td>
                  <td className="py-2.5 text-center">
                    <span className="font-black text-sm" style={{ color: c.avgCri >= 65 ? "#16a34a" : "#f97316" }}>{c.avgCri}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Skill Gap + Course Performance + AI Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        {/* Skill Gap Analysis */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Skill Gap Analysis</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <div className="space-y-3">
            {SKILL_GAPS.map((s, i) => (
              <div key={i}>
                <div className="flex justify-between mb-1">
                  <span className="text-xs font-semibold" style={{ color: "#475569" }}>{s.skill}</span>
                  <span className="text-xs font-black" style={{ color: s.color }}>{s.pct}%</span>
                </div>
                <div className="h-2 rounded-full overflow-hidden" style={{ background: "#f1f5f9" }}>
                  <div className="h-full rounded-full transition-all" style={{ width: `${s.pct}%`, background: s.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course Performance */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Course Performance</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <div className="space-y-3">
            {COURSE_PERFORMANCE.map((c, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b" style={{ borderColor: "#f1f5f9" }}>
                <span className="text-xs font-bold" style={{ color: "#2563eb" }}>{c.name}</span>
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold" style={{ color: "#64748b" }}>{c.enrolled}</span>
                  <span className="text-xs font-black" style={{ color: c.completion >= 50 ? "#16a34a" : "#f97316" }}>{c.completion}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AI Insights */}
        <div className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>AI Insights</h3>
            <MoreHorizontal size={16} style={{ color: "#94a3b8" }} />
          </div>
          <div className="space-y-4">
            <div className="p-3 rounded-xl" style={{ background: "#eff6ff", border: "1px solid #bfdbfe" }}>
              <p className="text-xs" style={{ color: "#475569" }}>
                Tier-3 Colleges scored <strong style={{ color: "#2563eb" }}>34% lower in Logical Reasoning.</strong>
              </p>
              <p className="text-xs mt-1 font-semibold" style={{ color: "#64748b" }}>Launch a focused bootcamp.</p>
            </div>
            <div className="p-3 rounded-xl" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
              <p className="text-xs" style={{ color: "#475569" }}>
                High Test Takers <strong style={{ color: "#f97316" }}>improve CRI by 22%.</strong>
              </p>
              <p className="text-xs mt-1 font-semibold" style={{ color: "#64748b" }}>Encourage more assessments.</p>
            </div>
            <div className="p-3 rounded-xl" style={{ background: "#f0fdf4", border: "1px solid #86efac" }}>
              <p className="text-xs" style={{ color: "#475569" }}>
                Students who complete <strong style={{ color: "#16a34a" }}>Aptitude Module</strong> are 3× more likely to get placed.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  const renderPricing = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <DollarSign size={20} style={{ color: "#f97316" }} />
        <h2 className="text-xl font-black" style={{ color: "#1e3a5f" }}>Module Pricing</h2>
        <span className="text-xs px-2 py-1 rounded-full font-bold" style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
          Super Admin Only
        </span>
      </div>
      <p className="text-sm" style={{ color: "#64748b" }}>Set the price (₹) for each module/course visible to students.</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {prices.map((p) => (
          <div key={p.id} className="bg-white rounded-2xl p-5 shadow-sm" style={{ border: "2px solid #e2e8f0" }}>
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="font-black text-sm" style={{ color: "#1e3a5f" }}>{p.name}</p>
                <p className="text-xs mt-0.5" style={{ color: "#94a3b8" }}>{p.desc}</p>
              </div>
              <button onClick={() => { setEditingPrice(p.id); setEditVal(String(p.price)); }}
                className="p-1.5 rounded-lg transition-all hover:bg-orange-50"
                style={{ color: "#f97316" }}>
                <Edit2 size={14} />
              </button>
            </div>
            <div className="mt-4">
              {editingPrice === p.id ? (
                <div className="flex items-center gap-2">
                  <span className="text-lg font-black" style={{ color: "#64748b" }}>₹</span>
                  <input
                    type="number"
                    value={editVal}
                    onChange={e => setEditVal(e.target.value)}
                    className="flex-1 px-3 py-2 rounded-xl text-lg font-black outline-none"
                    style={{ border: "2px solid #f97316", color: "#1e3a5f", background: "#fff7ed" }}
                    autoFocus
                  />
                  <button onClick={() => savePrice(p.id)} className="p-2 rounded-xl text-white" style={{ background: "#16a34a" }}>
                    <Save size={14} />
                  </button>
                  <button onClick={() => setEditingPrice(null)} className="p-2 rounded-xl" style={{ background: "#fee2e2", color: "#dc2626" }}>
                    <X size={14} />
                  </button>
                </div>
              ) : (
                <p className="text-3xl font-black" style={{ color: "#f97316" }}>₹{p.price.toLocaleString()}</p>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderUsers = () => (
    <div className="space-y-4">
      <h2 className="text-xl font-black" style={{ color: "#1e3a5f" }}>Registered Users</h2>
      <div className="bg-white rounded-2xl shadow-sm overflow-hidden" style={{ border: "1px solid #e2e8f0" }}>
        <table className="w-full text-sm">
          <thead style={{ background: "#f8fafc" }}>
            <tr>
              {["Name", "Email", "College", "Role", "Joined"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-xs font-bold uppercase tracking-wider" style={{ color: "#94a3b8" }}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {students.slice(0, 20).map((s, i) => (
              <tr key={i} className="border-t" style={{ borderColor: "#f1f5f9" }}>
                <td className="px-4 py-3 font-semibold" style={{ color: "#1e3a5f" }}>{s.full_name}</td>
                <td className="px-4 py-3" style={{ color: "#64748b" }}>{s.email}</td>
                <td className="px-4 py-3" style={{ color: "#64748b" }}>{s.college || "—"}</td>
                <td className="px-4 py-3">
                  <span className="px-2 py-0.5 rounded-full text-xs font-bold"
                    style={{ background: s.role === "super_admin" ? "#fef3c7" : "#eff6ff", color: s.role === "super_admin" ? "#d97706" : "#2563eb" }}>
                    {s.role || "user"}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs" style={{ color: "#94a3b8" }}>
                  {new Date(s.created_date).toLocaleDateString()}
                </td>
              </tr>
            ))}
            {students.length === 0 && (
              <tr><td colSpan={5} className="px-4 py-8 text-center text-sm" style={{ color: "#94a3b8" }}>Loading users...</td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );

  const renderContent = () => {
    if (activeNav === "settings") return renderPricing();
    if (activeNav === "users") return renderUsers();
    if (activeNav === "training_impact") return <TrainingImpactPanel students={students} criReports={criReports} />;
    if (activeNav === "talent" || activeNav === "analytics" || activeNav === "colleges") {
      return <PlacementDashboard students={students} criReports={criReports} />;
    }
    return renderDashboard();
  };

  if (!authUser) return null;

  return (
    <div className="flex min-h-screen" style={{ background: "#f0f4f8" }}>
      {/* Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 w-56 flex flex-col"
        style={{ background: "#1e2d3d", color: "white" }}>
        {/* Logo */}
        <div className="flex items-center gap-2.5 px-4 py-5 border-b" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/0e11a9b23_resized.jpeg"
            alt="Logo" className="w-8 h-8 rounded-lg object-contain" />
          <div>
            <p className="font-black text-xs leading-tight text-white">Metadamen Career AI OS</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
          {NAV_ITEMS.map(item => {
            const active = activeNav === item.id;
            return (
              <button key={item.id} onClick={() => setActiveNav(item.id)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all"
                style={{
                  background: active ? "rgba(249,115,22,0.2)" : "transparent",
                  color: active ? "#f97316" : "rgba(255,255,255,0.65)",
                  borderLeft: active ? "3px solid #f97316" : "3px solid transparent"
                }}>
                <item.icon size={15} />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t" style={{ borderColor: "rgba(255,255,255,0.1)" }}>
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-sm"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              {(authUser?.fullName || "A")[0]}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white truncate">{authUser?.fullName}</p>
              <p className="text-xs" style={{ color: "#f97316" }}>Super Admin</p>
            </div>
          </div>
          <button onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs transition-all hover:bg-white/10"
            style={{ color: "rgba(255,255,255,0.5)" }}>
            <LogOut size={13} /> Logout
          </button>
        </div>
      </aside>

      {/* Main */}
      <div className="flex-1 ml-56 flex flex-col min-h-screen">
        {/* Top bar */}
        <header className="sticky top-0 z-30 flex items-center justify-between px-6 py-3.5 border-b"
          style={{ background: "white", borderColor: "#e2e8f0" }}>
          <div className="flex items-center gap-3">
            <h1 className="text-base font-black" style={{ color: "#1e3a5f" }}>
              {activeNav === "settings" ? "Module Pricing" : activeNav === "users" ? "Users" : activeNav === "talent" ? "Talent Radar" : activeNav === "analytics" ? "Analytics" : activeNav === "colleges" ? "College Intelligence" : "Admin Dashboard"}
            </h1>
            <span className="text-xs px-2 py-0.5 rounded-full font-bold"
              style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
              Super Admin
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button className="p-2 rounded-xl hover:bg-gray-50" style={{ color: "#64748b" }}><Search size={17} /></button>
            <button className="p-2 rounded-xl hover:bg-gray-50" style={{ color: "#64748b" }}><Mail size={17} /></button>
            <button className="p-2 rounded-xl hover:bg-gray-50 relative" style={{ color: "#64748b" }}>
              <Bell size={17} />
              <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ background: "#f97316" }} />
            </button>
            <div className="w-8 h-8 rounded-full flex items-center justify-center font-black text-sm text-white"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              {(authUser?.fullName || "A")[0]}
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-6">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
