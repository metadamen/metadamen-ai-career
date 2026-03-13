import React, { useState } from "react";
import { X, User, Mail, Phone, GraduationCap, Lock, Eye, EyeOff } from "lucide-react";
import { base44 } from "@/api/base44Client";

const GRAD_YEARS = ["2024", "2025", "2026", "2027", "2028", "2029", "2030"];

export default function SignupModal({ onClose, onSuccess, pendingCRI }) {
  const [form, setForm] = useState({
    full_name: "", email: "", phone: "", college_name: "", graduation_year: "", password: ""
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);

  const validate = () => {
    const e = {};
    if (!form.full_name.trim()) e.full_name = "Required";
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = "Valid email required";
    if (!form.phone.match(/^\d{10,15}$/)) e.phone = "Numeric only, 10-15 digits";
    if (!form.college_name.trim()) e.college_name = "Required";
    if (!form.graduation_year) e.graduation_year = "Required";
    if (form.password.length < 8) e.password = "Min 8 characters";
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }
    setLoading(true);
    try {
      await base44.auth.updateMe({
        full_name: form.full_name,
        phone: form.phone,
        college_name: form.college_name,
        graduation_year: form.graduation_year,
        role: "student"
      });
      base44.analytics.track({ eventName: "signup_completed" });
      onSuccess();
    } catch (err) {
      setErrors({ submit: err.message || "Signup failed. Try again." });
    }
    setLoading(false);
  };

  const field = (key, label, icon, type = "text", extra = {}) => (
    <div>
      <label className="text-xs font-semibold mb-1 block" style={{ color: "#1e3a5f" }}>{label}</label>
      <div className="relative">
        <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }}>{icon}</span>
        <input
          type={type}
          value={form[key]}
          onChange={e => { setForm(f => ({ ...f, [key]: e.target.value })); setErrors(er => ({ ...er, [key]: "" })); }}
          className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm outline-none"
          style={{ border: `1px solid ${errors[key] ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc", color: "#1e3a5f" }}
          {...extra}
        />
      </div>
      {errors[key] && <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{errors[key]}</p>}
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.5)", backdropFilter: "blur(4px)" }}>
      <div className="w-full max-w-md rounded-2xl p-6 space-y-5 relative" style={{ background: "white", border: "1px solid #e2e8f0" }}>
        <button onClick={onClose} className="absolute top-4 right-4 p-1 rounded-lg hover:bg-gray-100">
          <X size={16} style={{ color: "#64748b" }} />
        </button>
        <div>
          <h2 className="text-xl font-bold" style={{ color: "#1e3a5f" }}>Create Your Account</h2>
          <p className="text-sm mt-1" style={{ color: "#64748b" }}>Save your CRI report & track your progress</p>
        </div>

        {pendingCRI && (
          <div className="rounded-xl p-3 flex items-center gap-3" style={{ background: "#fff7ed", border: "1px solid #fed7aa" }}>
            <span className="text-lg">🎯</span>
            <div>
              <p className="text-xs font-semibold" style={{ color: "#f97316" }}>Your CRI score: {pendingCRI.overall_cri}%</p>
              <p className="text-xs" style={{ color: "#92400e" }}>Sign up to save it permanently!</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          {field("full_name", "Full Name", <User size={14} />)}
          {field("email", "Email Address", <Mail size={14} />, "email")}
          {field("phone", "Phone Number", <Phone size={14} />, "tel", { placeholder: "10-digit number" })}
          {field("college_name", "College Name", <GraduationCap size={14} />)}

          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#1e3a5f" }}>Graduation Year</label>
            <select
              value={form.graduation_year}
              onChange={e => { setForm(f => ({ ...f, graduation_year: e.target.value })); setErrors(er => ({ ...er, graduation_year: "" })); }}
              className="w-full px-3 py-2.5 rounded-xl text-sm outline-none"
              style={{ border: `1px solid ${errors.graduation_year ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc", color: "#1e3a5f" }}
            >
              <option value="">Select year</option>
              {GRAD_YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
            {errors.graduation_year && <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{errors.graduation_year}</p>}
          </div>

          <div>
            <label className="text-xs font-semibold mb-1 block" style={{ color: "#1e3a5f" }}>Password</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2" style={{ color: "#94a3b8" }}><Lock size={14} /></span>
              <input
                type={showPass ? "text" : "password"}
                value={form.password}
                onChange={e => { setForm(f => ({ ...f, password: e.target.value })); setErrors(er => ({ ...er, password: "" })); }}
                className="w-full pl-9 pr-10 py-2.5 rounded-xl text-sm outline-none"
                style={{ border: `1px solid ${errors.password ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc", color: "#1e3a5f" }}
                placeholder="Min 8 characters"
              />
              <button type="button" onClick={() => setShowPass(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2">
                {showPass ? <EyeOff size={14} style={{ color: "#94a3b8" }} /> : <Eye size={14} style={{ color: "#94a3b8" }} />}
              </button>
            </div>
            {errors.password && <p className="text-xs mt-1" style={{ color: "#dc2626" }}>{errors.password}</p>}
          </div>

          {errors.submit && <p className="text-sm text-center" style={{ color: "#dc2626" }}>{errors.submit}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl font-semibold text-sm text-white transition-all hover:opacity-90 disabled:opacity-60"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}
          >
            {loading ? "Creating Account..." : "Create Free Account →"}
          </button>
        </form>
      </div>
    </div>
  );
}