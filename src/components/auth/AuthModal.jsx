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
    else if (tab === "signup" && form.password.length < 8) e.password = "Password must be at least 8 characters";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const saveAuth = ({ access_token, user, isGuest = false }) => {
    if (access_token) localStorage.setItem("auth_token", access_token);
    const userId = user?.id || user?.user_id || user?.email || null;
    localStorage.setItem("auth_user", JSON.stringify({
      user_id: userId || user?.email || null,
      id: userId || user?.email || null,
      fullName: user?.full_name || user?.fullName || "Student",
      email: user?.email || null,
      role: user?.role || "user",
      isGuest,
      isFirstDashboardVisit: user?.is_first_dashboard_visit !== false && user?.isFirstDashboardVisit !== false,
    }));
  };

  const upsertStudentRecord = async ({ fullName, email, phone, college }) => {
    if (!email) return null;
    try {
      const existing = await base44.entities.Student.filter({ email }, "-created_date", 1);
      const current = existing?.[0] || null;
      const base = {
        full_name: fullName || current?.full_name || "",
        email,
        phone: phone || current?.phone || "",
        college: college || current?.college || "",
        role: current?.role || "user",
        is_guest: current?.is_guest || false,
        is_first_dashboard_visit: current?.is_first_dashboard_visit ?? true,
        // This app previously used custom Student password hashing via backend functions.
        // When using Base44 Auth, we store a placeholder so schemas that require this field won't fail.
        password_hash: current?.password_hash || "base44_auth",
      };

      if (current?.id) {
        await base44.entities.Student.update(current.id, base);
        return current.id;
      }

      const created = await base44.entities.Student.create(base);
      return created?.id || null;
    } catch (_) {
      return null;
    }
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    setApiError("");
    try {
      if (tab === "signup") {
        await base44.auth.register({ email: form.email, password: form.password });
        const { access_token, user } = await base44.auth.loginViaEmailPassword(form.email, form.password);
        const updatedUser = await base44.auth.updateMe({
          full_name: form.fullName,
          phone: form.phone,
          college: form.college,
          college_name: form.college,
          role: user?.role || "user",
        });
        saveAuth({ access_token, user: updatedUser });
        await upsertStudentRecord({
          fullName: updatedUser?.full_name || form.fullName,
          email: updatedUser?.email || form.email,
          phone: updatedUser?.phone || form.phone,
          college: updatedUser?.college || form.college,
        });

        // Super admin redirect
        if (updatedUser?.role === "super_admin") {
          window.location.href = createPageUrl("AdminDashboard");
          return;
        }

        // Transfer guest CRI to new account if available
        const criSource = pendingCRI || (() => { try { return JSON.parse(localStorage.getItem("guest_cri") || "null"); } catch { return null; } })();
        if (criSource) {
          await base44.entities.CRIReport.create({
            user_id: updatedUser?.id,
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
        const { access_token, user } = await base44.auth.loginViaEmailPassword(form.email, form.password);
        saveAuth({ access_token, user });
        await upsertStudentRecord({
          fullName: user?.full_name || form.fullName,
          email: user?.email || form.email,
          phone: user?.phone || form.phone,
          college: user?.college || form.college,
        });
        onSuccess?.({
          token: access_token,
          user_id: user?.id,
          fullName: user?.full_name,
          email: user?.email,
          role: user?.role,
          isGuest: false,
          isFirstDashboardVisit: user?.is_first_dashboard_visit !== false,
        });
        if (user?.role === "super_admin") {
          window.location.href = createPageUrl("AdminDashboard");
          return;
        }
        window.location.href = createPageUrl("Dashboard");
        return;
      }
    } catch (err) {
      const msg =
        err?.data?.detail ||
        err?.data?.message ||
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        err?.message ||
        "Something went wrong. Please try again.";
      setApiError(msg);
    }
    setLoading(false);
  };

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleGuestLogin = async () => {
    setLoading(true);
    setApiError("");
    try {
      const guestId = typeof crypto !== "undefined" && crypto.randomUUID
        ? `guest_${crypto.randomUUID()}`
        : `guest_${Date.now()}_${Math.random().toString(36).slice(2)}`;

      const guestUser = {
        id: guestId,
        email: `${guestId}@guest.local`,
        full_name: "Guest User",
        role: "guest",
        is_first_dashboard_visit: true,
      };

      // Keep compatibility with existing local checks
      localStorage.setItem("auth_token", "guest");
      saveAuth({ access_token: "guest", user: guestUser, isGuest: true });
      onSuccess?.({ token: "guest", user_id: guestId, email: guestUser.email, fullName: guestUser.full_name, role: "guest", isGuest: true });
    } catch (err) {
      setApiError(err?.message || "Guest login failed.");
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
    try {
      await base44.auth.resetPasswordRequest(forgotEmail);
    } catch (_) {
      // Avoid user enumeration, but still show a consistent success UX.
    }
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
