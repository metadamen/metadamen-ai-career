import React, { useEffect, useState } from "react";
import { createPageUrl } from "@/utils";
import AuthModal from "@/components/auth/AuthModal";

export default function AuthGuard({ children }) {
  const [checked, setChecked] = useState(false);
  const [authed, setAuthed] = useState(false);
  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    const token = localStorage.getItem("auth_token");
    if (raw && token) {
      const u = JSON.parse(raw);
      // Guest users are NOT registered — block them
      if (!u.isGuest && u.role !== "guest") {
        setAuthed(true);
        setChecked(true);
        return;
      }
    }
    setAuthed(false);
    setChecked(true);
    setShowModal(true);
  }, []);

  const handleSuccess = (data) => {
    if (!data.isGuest && data.role !== "guest") {
      setAuthed(true);
      setShowModal(false);
    } else {
      window.location.href = createPageUrl("CareerDiagnostic");
    }
  };

  if (!checked) return null;

  if (!authed) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-6 px-4"
        style={{ background: "linear-gradient(135deg, #eff6ff, #fff7ed)" }}>
        <div className="text-center space-y-3 max-w-md">
          <div className="w-16 h-16 rounded-2xl mx-auto flex items-center justify-center text-3xl"
            style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>🔒</div>
          <h2 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>Registered Users Only</h2>
          <p className="text-sm" style={{ color: "#64748b" }}>
            This feature is exclusively available to registered users. Sign up for free to unlock your full AI Career OS — Dashboard, Mock Interviews, Skill Lab, Learning Paths & more.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-2">
            <button onClick={() => setShowModal(true)}
              className="px-6 py-3 rounded-xl font-bold text-sm text-white"
              style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
              Sign Up Free
            </button>
            <a href={createPageUrl("CareerDiagnostic")}
              className="px-6 py-3 rounded-xl font-bold text-sm text-center"
              style={{ background: "white", color: "#2563eb", border: "1px solid #bfdbfe" }}>
              Try Free Diagnostic
            </a>
          </div>
        </div>

        {showModal && (
          <AuthModal
            mode="signup"
            onClose={() => { setShowModal(false); window.location.href = createPageUrl("Landing"); }}
            onSuccess={handleSuccess}
          />
        )}
      </div>
    );
  }

  return children;
}