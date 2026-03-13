import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import {
  LayoutDashboard, Brain, Zap, Code2, BookOpen, Users, BarChart3, Menu, X, ChevronRight, LogOut, UserCircle, Mail, Info, Target
} from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";
import ARIAChatbotWidget from "@/components/aria/ARIAChatbotWidget";

const NAV_ITEMS = [
  { label: "Home", icon: LayoutDashboard, page: "Landing", color: "#f97316" },
  { label: "Dashboard", icon: LayoutDashboard, page: "Dashboard", color: "#2563eb" },
  { label: "Career Diagnostic", icon: Brain, page: "CareerDiagnostic", color: "#f97316" },

  { label: "Interview – ARIA", icon: Zap, page: "ARIAInterview", color: "#D4AF37" },
  { label: "Skill Lab", icon: Code2, page: "SkillLab", color: "#2563eb" },
  { label: "Learning Paths", icon: BookOpen, page: "LearningPaths", color: "#f97316" },
  { label: "Analytics", icon: BarChart3, page: "Analytics", color: "#dc2626" },
  { label: "Talent Pool", icon: Users, page: "RecruiterTalentPool", color: "#16a34a" },
  { label: "About Us", icon: Info, page: "AboutUs", color: "#7c3aed" },
  { label: "Contact Us", icon: Mail, page: "Contact", color: "#059669" },
];

export default function Layout({ children, currentPageName }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [authModal, setAuthModal] = useState(null); // null | "signin" | "signup"
  const [authUser, setAuthUser] = useState(null);

  useEffect(() => {
    const u = localStorage.getItem("auth_user");
    if (u) setAuthUser(JSON.parse(u));
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("auth_token");
    localStorage.removeItem("auth_user");
    localStorage.removeItem("base44_access_token");
    localStorage.removeItem("token");
    setAuthUser(null);
  };

  const handleAuthSuccess = (data) => {
    setAuthModal(null);
    const u = { fullName: data.fullName || data.name || "Guest", email: data.email, role: data.role, isGuest: data.isGuest };
    setAuthUser(u);
    if (data.isGuest || data.role === "guest") window.location.href = createPageUrl("CareerDiagnostic");
    else window.location.href = createPageUrl("Dashboard");
  };

  return (
    <div className="flex min-h-screen" style={{ background: "var(--surface)", color: "var(--text-primary)" }}>
      <style>{`
        :root {
          --primary: #2563eb;
          --primary-light: #3b82f6;
          --accent: #f97316;
          --accent-2: #ea580c;
          --surface: #f8fafc;
          --surface-2: #ffffff;
          --surface-3: #eff6ff;
          --border: rgba(37,99,235,0.12);
          --text-primary: #1e3a5f;
          --text-secondary: #64748b;
          --success: #16a34a;
          --warning: #f97316;
          --danger: #dc2626;
        }
        * { box-sizing: border-box; }
        body { margin: 0; font-family: 'Inter', system-ui, sans-serif; -webkit-font-smoothing: antialiased; background: #f8fafc; color: #1e3a5f; }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(37,99,235,0.25); border-radius: 10px; }
        .glass { background: rgba(255,255,255,0.8); backdrop-filter: blur(20px); border: 1px solid rgba(37,99,235,0.12); }
        .card-hover { transition: transform 0.2s ease, box-shadow 0.2s ease; }
        .card-hover:hover { transform: translateY(-2px); box-shadow: 0 8px 40px rgba(37,99,235,0.15); }
        .gradient-text { background: linear-gradient(135deg, #f97316, #ea580c); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .gradient-text-purple { background: linear-gradient(135deg, #2563eb, #1d4ed8); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; }
        .cri-ring { filter: drop-shadow(0 0 12px rgba(249,115,22,0.5)); }
        @keyframes pulse-ring { 0% { box-shadow: 0 0 0 0 rgba(249,115,22,0.4); } 70% { box-shadow: 0 0 0 15px rgba(249,115,22,0); } 100% { box-shadow: 0 0 0 0 rgba(249,115,22,0); } }
        .pulse-ring { animation: pulse-ring 2s infinite; }
      `}</style>

      {/* Sidebar */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-60 flex flex-col transition-transform duration-300 lg:translate-x-0 ${mobileOpen ? "translate-x-0" : "-translate-x-full"}`}
        style={{ background: "white", borderRight: "1px solid #e2e8f0", boxShadow: "2px 0 20px rgba(37,99,235,0.08)" }}>

        {/* Logo */}
        <div className="flex items-center gap-3 px-5 py-6 border-b" style={{ borderColor: "#f0f4ff", background: "linear-gradient(135deg, #eff6ff, #fff7ed)" }}>
          <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/0e11a9b23_resized.jpeg" alt="Metadamen Logo" className="w-10 h-10 rounded-xl object-contain" style={{ background: "white" }} />
          <div>
            <p className="font-bold text-sm leading-tight" style={{ color: "#1e3a5f" }}>Metadamen AI Career OS™</p>
            <p className="text-xs" style={{ color: "#64748b" }}>Diagnose. Develop. Dominate.</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          {NAV_ITEMS.map((item) => {
            const active = currentPageName === item.page;
            const isRegistered = authUser && !authUser.isGuest && authUser.role !== "guest";
            const publicPages = ["Landing", "CareerDiagnostic", "AboutUs", "Contact"];
            const disabled = !isRegistered && !publicPages.includes(item.page);
            return disabled ? (
              <div
                key={item.page}
                title="Register free to unlock"
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl cursor-not-allowed opacity-40"
                style={{ color: "#94a3b8", borderLeft: "3px solid transparent" }}
              >
                <item.icon size={16} style={{ color: "#cbd5e1" }} />
                <span className="text-sm font-medium">{item.label}</span>
                <span className="ml-auto text-xs px-1.5 py-0.5 rounded" style={{ background: "#f1f5f9", color: "#94a3b8" }}>🔒</span>
              </div>
            ) : (
              <Link
                key={item.page}
                to={createPageUrl(item.page)}
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all group"
                style={{
                  background: active ? `${item.color}15` : "transparent",
                  color: active ? item.color : "#64748b",
                  borderLeft: active ? `3px solid ${item.color}` : "3px solid transparent"
                }}
              >
                <item.icon size={16} style={{ color: active ? item.color : "#94a3b8" }} />
                <span className="text-sm font-medium">{item.label}</span>
                {active && <ChevronRight size={12} className="ml-auto" style={{ color: item.color }} />}
              </Link>
            );
          })}
        </nav>


      </aside>

      {/* Auth Modal */}
      {authModal && <AuthModal mode={authModal} onClose={() => setAuthModal(null)} onSuccess={handleAuthSuccess} />}

      {/* Mobile overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-30 lg:hidden" style={{ background: "rgba(0,0,0,0.6)", backdropFilter: "blur(4px)" }}
          onClick={() => setMobileOpen(false)} />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col lg:ml-60">
        {/* Mobile header */}
        <header className="lg:hidden flex items-center justify-between px-4 py-3 border-b" style={{ background: "white", borderColor: "#e2e8f0" }}>
          <div className="flex items-center gap-2">
            <img src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/0e11a9b23_resized.jpeg" alt="Metadamen Logo" className="w-7 h-7 rounded-lg object-contain" style={{ background: "white" }} />
            <span className="font-semibold text-sm" style={{ color: "#1e3a5f" }}>Metadamen AI Career OS™</span>
          </div>
          <div className="flex items-center gap-2">
            {authUser ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: "#eff6ff", border: "1px solid #dbeafe" }}>
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
                  {(authUser.fullName || authUser.name || "U")[0].toUpperCase()}
                </div>
                <span className="text-xs font-medium" style={{ color: "#1e3a5f" }}>{authUser.fullName || authUser.name}</span>
                {authUser.isGuest && <span className="text-xs px-1.5 py-0.5 rounded-full font-semibold" style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>Guest</span>}
                <button onClick={handleLogout} className="ml-1" title="Logout">
                  <LogOut size={13} style={{ color: "#94a3b8" }} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <button onClick={() => setAuthModal("signin")} className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #dbeafe" }}>
                  Sign In
                </button>
                <button onClick={() => setAuthModal("signup")} className="px-3 py-1.5 rounded-lg text-xs font-semibold"
                  style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                  Sign Up
                </button>
              </div>
            )}
            <button onClick={() => setMobileOpen(true)} className="p-2 rounded-lg" style={{ background: "#eff6ff", border: "1px solid #dbeafe" }}>
              <Menu size={18} style={{ color: "#2563eb" }} />
            </button>
          </div>
        </header>

        {/* Desktop top-right bar: hidden on Landing (Landing has its own top-right auth UI) */}
        {currentPageName !== "Landing" && (
          <div className="hidden lg:flex items-center justify-end px-5 py-2.5 border-b" style={{ background: "white", borderColor: "#e2e8f0" }}>
            {authUser ? (
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-xl" style={{ background: "#f8fafc", border: "1px solid #e2e8f0" }}>
                <div className="w-6 h-6 rounded-lg flex items-center justify-center text-xs font-bold"
                  style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
                  {(authUser.fullName || authUser.name || "U")[0].toUpperCase()}
                </div>
                <span className="text-xs font-medium" style={{ color: "#1e3a5f" }}>{authUser.fullName || authUser.name}</span>
                {authUser.isGuest && <span className="text-xs px-2 py-0.5 rounded-full font-semibold" style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>Guest</span>}
                <button onClick={handleLogout} className="ml-1 p-1 rounded-lg hover:bg-gray-100 transition-colors" title="Logout">
                  <LogOut size={13} style={{ color: "#94a3b8" }} />
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <button onClick={() => setAuthModal("signin")} className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #dbeafe" }}>
                  Sign In
                </button>
                <button onClick={() => setAuthModal("signup")} className="px-4 py-1.5 rounded-lg text-sm font-semibold transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #f97316, #ea580c)", color: "white" }}>
                  Sign Up Free
                </button>
              </div>
            )}
          </div>
        )}

        <main className="flex-1 overflow-auto" style={{ background: "#f8fafc" }}>

          {children}
        </main>

        <footer className="border-t py-4 px-6 text-center text-xs" style={{ borderColor: "#e2e8f0", color: "#94a3b8", background: "white" }}>
          <p>© 2026 Metadamen AI Career OS™. All rights reserved.</p>
        </footer>
      </div>
      <ARIAChatbotWidget />
    </div>
  );
}
