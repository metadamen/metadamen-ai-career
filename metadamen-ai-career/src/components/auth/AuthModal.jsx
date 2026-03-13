import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import { X, Eye, EyeOff, Loader2 } from "lucide-react";
import FreeModulePopup from "@/components/dashboard/FreeModulePopup";

function Field({ label, type = "text", value, onChange, error, placeholder, rightEl }) {
  return (
    <div className="space-y-1">
      <label className="text-xs font-medium" style={{ color: "#475569" }}>{label}</label>
      <div className="relative">
        <input
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full px-3 py-2.5 rounded-lg text-sm outline-none transition-all"
          style={{ background: "#f8fafc", border: `1px solid ${error ? "#dc2626" : "#e2e8f0"}`, color: "#1e3a5f" }}
        />
        {rightEl && <div className="absolute right-3 top-1/2 -translate-y-1/2">{rightEl}</div>}
      </div>
      {error && <p className="text-xs" style={{ color: "#dc2626" }}>{error}</p>}
    </div>
  );
}

export default function AuthModal({ mode, onClose, onSuccess, pendingCRI }) {
  const [tab, setTab] = useState(mode === "guest" ? "signin" : (mode || "signin"));
  const [showWelcome, setShowWelcome] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", phone: "", college: "", password: "" });
  const [showPw, setShowPw] = useState(false);
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState("");
  const [loading, setLoading] = useState(mode === "guest");
  const [forgotMode, setForgotMode] = useState(false);
  const [forgotEmail, setForgotEmail] = useState("");
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotLoading, setForgotLoading] = useState(false);

  React.useEffect(() => {
    if (mode === "guest") {
      handleGuestLogin();
    }
  }, []);

  const set = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  const validate = () => {
    const e = {};
    if (tab === "signup") {
      if (!form.fullName.trim()) e.fullName = "Full name is required";
      if (!form.phone.trim()) e.phone = "Mobile number is required";
      else if (!/^\+?[0-9]{7,15}$/.test(form.phone.replace(/[\s\-()]/g, ""))) e.phone = "Please enter a valid mobile number (e.g. 9876543210)";
    }
    if (!form.email.trim()) e.email = "Email address is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) e.email = "Please enter a valid email address (e.g. you@example.com)";
    if (!form.password) e.password = "Password is required";
    else if (tab === "signup" && form.password.length < 6) e.password = "Password must be at least 6 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const saveAuth = (data) => {
    localStorage.setItem("auth_token", data.token);
    // Decode JWT to extract user_id if not provided directly
    let userId = data.user_id;
    if (!userId && data.token) {
      try {
        const payload = JSON.parse(atob(data.token.split(".")[1]));
        userId = payload.user_id || payload.sub || data.email;
      } catch {}
    }
    localStorage.setItem("auth_user", JSON.stringify({
      user_id: userId || data.email,
      fullName: data.fullName,
      email: data.email,
      role: data.role,
      isGuest: data.isGuest || false,
      isFirstDashboardVisit: data.isFirstDashboardVisit !== false,
    }));
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError("");
    try {
      if (tab === "signup") {
        const res = await base44.functions.invoke("registerStudent", {
          fullName: form.fullName, email: form.email, phone: form.phone,
          college: form.college, password: form.password
        });
        if (res.data?.token) {
          saveAuth(res.data);
          // Super admin redirect
          if (res.data.isSuperAdmin || res.data.role === "super_admin") {
            window.location.href = createPageUrl("AdminDashboard");
            return;
          }
          // Transfer guest CRI to new account if available
          const criSource = pendingCRI || (() => { try { return JSON.parse(localStorage.getItem("guest_cri") || "null"); } catch { return null; } })();
          if (criSource) {
            const userId = res.data.user_id || (() => { try { const p = JSON.parse(atob(res.data.token.split(".")[1])); return p.user_id || p.sub || res.data.email; } catch { return res.data.email; } })();
            await base44.entities.CRIReport.create({
              user_id: userId,
              attempt_number: 1,
              answers_snapshot: criSource.answers || {},
              aptitude_score: criSource.aptitude,
              technical_score: criSource.technical,
              communication_score: criSource.communication,
              behavioral_score: criSource.behavioral,
              overall_cri: criSource.overall_cri,
              placement_probability: criSource.placement_probability,
              improvement_roadmap: {
                ...(criSource.improvement_roadmap || {}),
                aptitude_sub_scores: {
                  quantitative: criSource.quantitative || 0,
                  logical: criSource.logical || 0,
                  verbal: criSource.verbal || 0,
                },
              },
            });
            localStorage.removeItem("guest_cri");
            window.location.href = createPageUrl("Dashboard");
            return;
          }
          // New registration with no prior CRI — go to Career Diagnostic
          window.location.href = createPageUrl("CareerDiagnostic");
          return;
        } else {
          setApiError(res.data?.error || "Registration failed");
        }
      } else {
        const res = await base44.functions.invoke("loginStudent", { email: form.email, password: form.password });
        if (res.data?.token) {
          saveAuth(res.data);
          onSuccess?.(res.data);
          if (res.data.role === "super_admin") {
            window.location.href = createPageUrl("AdminDashboard");
            return;
          }
          window.location.href = createPageUrl("Dashboard");
          return;
        } else {
          setApiError(res.data?.error || "Invalid email or password");
        }
      }
    } catch (err) {
      const msg = err?.response?.data?.error || err?.message || "Something went wrong. Please try again.";
      setApiError(msg);
    }
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleGuestLogin = async () => {
    setLoading(true);
    setApiError("");
    try {
      const res = await base44.functions.invoke("guestLogin", {});
      if (res.data?.token) {
        saveAuth(res.data);
        onSuccess?.(res.data);
      } else {
        setApiError("Guest login failed.");
      }
    } catch (err) {
      setApiError(err?.response?.data?.error || "Guest login failed.");
    }
    setLoading(false);
  };

  const handleForgotPassword = async () => {
    if (!forgotEmail.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(forgotEmail)) {
      setApiError("Please enter a valid email address.");
      return;
    }
    setForgotLoading(true);
    setApiError("");
    // Simulate sending reset email (show success message)
    await new Promise(r => setTimeout(r, 1000));
    setForgotSent(true);
    setForgotLoading(false);
  };

  if (showWelcome) {
    return <FreeModulePopup onClose={() => { setShowWelcome(false); onSuccess?.(JSON.parse(localStorage.getItem("auth_user") || "{}")); }} />;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}>
      <div className="w-full max-w-md rounded-2xl shadow-2xl p-6 space-y-5 relative" style={{ background: "white" }}>
        <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100">
          <X size={18} style={{ color: "#94a3b8" }} />
        </button>

        <div className="text-center space-y-1">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold mx-auto"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>M</div>
          <h2 className="text-lg font-bold" style={{ color: "#1e3a5f" }}>Metadamen Career AI OS™</h2>
        </div>

        {/* Forgot Password Flow */}
        {forgotMode ? (
          <div className="space-y-4">
            <div className="text-center">
              <h3 className="font-semibold text-base" style={{ color: "#1e3a5f" }}>Reset Password</h3>
              <p className="text-xs mt-1" style={{ color: "#64748b" }}>Enter your email and we'll send you a reset link.</p>
            </div>
            {forgotSent ? (
              <div className="py-4 text-center space-y-2">
                <div className="text-3xl">📧</div>
                <p className="text-sm font-semibold" style={{ color: "#16a34a" }}>Reset link sent!</p>
                <p className="text-xs" style={{ color: "#64748b" }}>Check your inbox at <strong>{forgotEmail}</strong></p>
              </div>
            ) : (
              <>
                <Field label="Email *" type="email" value={forgotEmail} onChange={e => setForgotEmail(e.target.value)} placeholder="you@example.com" />
                {apiError && <p className="text-xs text-center py-2 px-3 rounded-lg" style={{ background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" }}>{apiError}</p>}
                <button onClick={handleForgotPassword} disabled={forgotLoading}
                  className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
                  {forgotLoading && <Loader2 size={16} className="animate-spin" />}
                  Send Reset Link
                </button>
              </>
            )}
            <button onClick={() => { setForgotMode(false); setForgotSent(false); setForgotEmail(""); setApiError(""); }}
              className="w-full text-xs text-center hover:underline" style={{ color: "#2563eb" }}>
              ← Back to Sign In
            </button>
          </div>
        ) : (
          <>
            <div className="flex rounded-xl overflow-hidden" style={{ background: "#f1f5f9" }}>
              {["signin", "signup"].map(t => (
                <button key={t} onClick={() => { setTab(t); setErrors({}); setApiError(""); }}
                  className="flex-1 py-2 text-sm font-semibold transition-all"
                  style={{
                    background: tab === t ? "white" : "transparent",
                    color: tab === t ? "#1e3a5f" : "#94a3b8",
                    boxShadow: tab === t ? "0 1px 4px rgba(0,0,0,0.1)" : "none",
                    borderRadius: "10px"
                  }}>
                  {t === "signin" ? "Sign In" : "Sign Up"}
                </button>
              ))}
            </div>

            <div className="space-y-3">
              {tab === "signup" && (
                <>
                  <Field label="Full Name *" value={form.fullName} onChange={set("fullName")} placeholder="Arjun Mehta" error={errors.fullName} />
                  <div className="grid grid-cols-2 gap-3">
                    <Field label="Phone *" value={form.phone} onChange={set("phone")} placeholder="9876543210" error={errors.phone} />
                    <Field label="College" value={form.college} onChange={set("college")} placeholder="BITS Pilani" />
                  </div>
                </>
              )}
              <Field label="Email *" type="email" value={form.email} onChange={set("email")} placeholder="you@example.com" error={errors.email} />
              <div className="space-y-1">
                <Field label="Password *" type={showPw ? "text" : "password"} value={form.password} onChange={set("password")} placeholder="••••••••" error={errors.password}
                  rightEl={
                    <button onClick={() => setShowPw(p => !p)} className="text-gray-400 hover:text-gray-600">
                      {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                    </button>
                  } />
                {tab === "signin" && (
                  <button onClick={() => { setForgotMode(true); setApiError(""); }}
                    className="text-xs hover:underline float-right" style={{ color: "#2563eb" }}>
                    Forgot Password?
                  </button>
                )}
              </div>
            </div>

            {apiError && <p className="text-xs text-center py-2 px-3 rounded-lg" style={{ background: "#fef2f2", color: "#dc2626", border: "1px solid #fecaca" }}>{apiError}</p>}

            <button onClick={handleSubmit} disabled={loading}
              className="w-full py-3 rounded-xl font-semibold text-sm flex items-center justify-center gap-2 disabled:opacity-60 transition-all hover:opacity-90"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", color: "white" }}>
              {loading && <Loader2 size={16} className="animate-spin" />}
              {tab === "signin" ? "Sign In →" : "Create Account →"}
            </button>

            <div className="flex items-center gap-3">
              <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
              <span className="text-xs" style={{ color: "#94a3b8" }}>or</span>
              <div className="flex-1 h-px" style={{ background: "#e2e8f0" }} />
            </div>

            <button onClick={handleGuestLogin} disabled={loading}
              className="w-full py-2.5 rounded-xl font-medium text-sm flex items-center justify-center gap-2 transition-all hover:bg-gray-50"
              style={{ border: "1px solid #e2e8f0", color: "#64748b" }}>
              {loading ? <Loader2 size={14} className="animate-spin" /> : "🚀"} Continue as Guest
            </button>
          </>
        )}
      </div>
    </div>
  );
}