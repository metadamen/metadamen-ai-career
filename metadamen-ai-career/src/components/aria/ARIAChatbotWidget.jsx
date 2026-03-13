import React, { useState } from "react";
import { X, MessageSquare, Zap, User, Mail, Phone, ChevronDown, ArrowRight, Mic } from "lucide-react";

const SERVICES = [
  { value: "technical", label: "Technical Assistant", icon: "💻", color: "#2563eb", desc: "DSA, CS fundamentals, coding prep" },
  { value: "aptitude", label: "Aptitude Assistant", icon: "🧠", color: "#f97316", desc: "Quant, Logical & Verbal practice" },
  { value: "hr", label: "HR Preparation", icon: "🤝", color: "#059669", desc: "Behavioral, STAR method, HR questions" },
  { value: "communication", label: "Communication Support", icon: "🗣️", color: "#7c3aed", desc: "Confidence, clarity & presentation" },
];

const ARIA_GREETINGS = {
  technical: "Hi! I'm ARIA 👋 Ready to sharpen your Technical skills? Let's start with DSA, OS, DBMS or coding!",
  aptitude: "Hi! I'm ARIA 👋 Let's ace your Aptitude! We'll tackle Quant, Logical Reasoning & Verbal together.",
  hr: "Hi! I'm ARIA 👋 Let's nail your HR round! I'll help you master STAR method, behavioral Q&As and more.",
  communication: "Hi! I'm ARIA 👋 Let's boost your Communication skills — from confidence to clarity and presentation!",
};

export default function ARIAChatbotWidget({ onLaunchMode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState("form"); // "form" | "chat"
  const [form, setForm] = useState({ name: "", email: "", mobile: "", service: "" });
  const [errors, setErrors] = useState({});
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedService, setSelectedService] = useState(null);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.match(/^[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}$/)) e.email = "Enter a valid email address";
    const digits = form.mobile.replace(/\D/g, "");
    if (!digits || digits.length < 10 || digits.length > 15) e.mobile = "Enter a valid 10-digit mobile number";
    if (!form.service) e.service = "Please select a service";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleStart = async () => {
    if (!validate()) return;
    const svc = SERVICES.find(s => s.value === form.service);
    setSelectedService(svc);
    setMessages([{ role: "aria", text: ARIA_GREETINGS[form.service] }]);
    setStep("chat");

    // Send visitor details to support email
    try {
      const { base44 } = await import("@/api/base44Client");
      await base44.integrations.Core.SendEmail({
        to: "support@metadamen.com",
        from_name: "ARIA Chatbot – Metadamen",
        subject: `New ARIA Chat Visitor: ${form.name}`,
        body: `A new visitor has started a chat with ARIA.\n\nName: ${form.name}\nEmail: ${form.email}\nMobile: ${form.mobile}\nService Selected: ${svc?.label || form.service}\n\n— Metadamen AI Career OS™`,
      });
    } catch (_) {
      // Silently fail — don't block the chat experience
    }
  };

  const sendMessage = async () => {
    if (!input.trim() || loading) return;
    const userMsg = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setLoading(true);

    const { base44 } = await import("@/api/base44Client");
    const result = await base44.integrations.Core.InvokeLLM({
      prompt: `You are ARIA, Metadamen's AI career coach specializing in ${selectedService?.label}. 
The student's name is ${form.name}.
Service context: ${selectedService?.desc}

Keep responses concise (2-4 sentences), helpful, and encouraging. 
If the student asks a practice question, give a model answer or guide them.
If they share an answer, give constructive feedback.

Student says: "${userMsg}"`,
    });

    setMessages(prev => [...prev, { role: "aria", text: result }]);
    setLoading(false);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); sendMessage(); }
  };

  const reset = () => { setStep("form"); setForm({ name: "", email: "", mobile: "", service: "" }); setMessages([]); setErrors({}); setSelectedService(null); };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setOpen(o => !o)}
        className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-2xl transition-all hover:scale-110"
        style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)", boxShadow: "0 4px 24px rgba(212,175,55,0.5)" }}>
        {open ? <X size={22} color="white" /> : <MessageSquare size={22} color="white" />}
        {!open && (
          <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-white"
            style={{ background: "#16a34a", fontSize: 9, fontWeight: 700 }}>AI</span>
        )}
      </button>

      {/* Widget Panel */}
      {open && (
        <div className="fixed bottom-24 right-6 z-50 w-80 sm:w-96 rounded-2xl shadow-2xl flex flex-col overflow-hidden"
          style={{ border: "1px solid #e2e8f0", background: "white", maxHeight: "80vh" }}>

          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 flex-shrink-0"
            style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)" }}>
            <div className="w-9 h-9 rounded-full flex items-center justify-center text-xl"
              style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)" }}>🤖</div>
            <div className="flex-1">
              <p className="font-black text-sm text-white">ARIA</p>
              <p className="text-xs" style={{ color: "#93c5fd" }}>AI Career Coach · Online</p>
            </div>
            {step === "chat" && (
              <button onClick={reset} className="text-xs px-2 py-1 rounded-lg font-semibold"
                style={{ background: "rgba(255,255,255,0.15)", color: "white" }}>
                ← Back
              </button>
            )}
            <div className="w-2 h-2 rounded-full" style={{ background: "#4ade80" }} />
          </div>

          {/* FORM STEP */}
          {step === "form" && (
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              <p className="text-xs text-center font-semibold" style={{ color: "#64748b" }}>
                Tell ARIA how to help you 👇
              </p>

              {/* Name */}
              <div className="space-y-1">
                <label className="text-xs font-bold" style={{ color: "#1e3a5f" }}>Full Name *</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ border: `1px solid ${errors.name ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc" }}>
                  <User size={13} style={{ color: "#94a3b8" }} />
                  <input className="flex-1 text-sm bg-transparent outline-none" placeholder="Your name"
                    value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
                </div>
                {errors.name && <p className="text-xs" style={{ color: "#dc2626" }}>{errors.name}</p>}
              </div>

              {/* Email */}
              <div className="space-y-1">
                <label className="text-xs font-bold" style={{ color: "#1e3a5f" }}>Email *</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ border: `1px solid ${errors.email ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc" }}>
                  <Mail size={13} style={{ color: "#94a3b8" }} />
                  <input className="flex-1 text-sm bg-transparent outline-none" placeholder="your@email.com" type="email"
                    value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
                </div>
                {errors.email && <p className="text-xs" style={{ color: "#dc2626" }}>{errors.email}</p>}
              </div>

              {/* Mobile */}
              <div className="space-y-1">
                <label className="text-xs font-bold" style={{ color: "#1e3a5f" }}>Mobile Number *</label>
                <div className="flex items-center gap-2 px-3 py-2 rounded-xl" style={{ border: `1px solid ${errors.mobile ? "#dc2626" : "#e2e8f0"}`, background: "#f8fafc" }}>
                  <Phone size={13} style={{ color: "#94a3b8" }} />
                  <input className="flex-1 text-sm bg-transparent outline-none" placeholder="+91 98765 43210" type="tel"
                    value={form.mobile} onChange={e => setForm(f => ({ ...f, mobile: e.target.value }))} />
                </div>
                {errors.mobile && <p className="text-xs" style={{ color: "#dc2626" }}>{errors.mobile}</p>}
              </div>

              {/* Service */}
              <div className="space-y-2">
                <label className="text-xs font-bold" style={{ color: "#1e3a5f" }}>What do you need help with? *</label>
                <div className="space-y-2">
                  {SERVICES.map(svc => (
                    <button key={svc.value} onClick={() => setForm(f => ({ ...f, service: svc.value }))}
                      className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all"
                      style={{
                        border: `1px solid ${form.service === svc.value ? svc.color : "#e2e8f0"}`,
                        background: form.service === svc.value ? `${svc.color}10` : "#f8fafc",
                      }}>
                      <span className="text-lg">{svc.icon}</span>
                      <div>
                        <p className="text-xs font-bold" style={{ color: form.service === svc.value ? svc.color : "#1e3a5f" }}>{svc.label}</p>
                        <p className="text-xs" style={{ color: "#94a3b8" }}>{svc.desc}</p>
                      </div>
                    </button>
                  ))}
                </div>
                {errors.service && <p className="text-xs" style={{ color: "#dc2626" }}>{errors.service}</p>}
              </div>

              <button onClick={handleStart}
                className="w-full py-3 rounded-xl text-sm font-black text-white flex items-center justify-center gap-2 transition-all hover:opacity-90"
                style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)" }}>
                Chat with ARIA <ArrowRight size={15} />
              </button>
            </div>
          )}

          {/* CHAT STEP */}
          {step === "chat" && (
            <>
              {/* Service badge */}
              {selectedService && (
                <div className="px-4 py-2 flex items-center gap-2 flex-shrink-0"
                  style={{ background: `${selectedService.color}10`, borderBottom: "1px solid #f0f4ff" }}>
                  <span className="text-base">{selectedService.icon}</span>
                  <span className="text-xs font-bold" style={{ color: selectedService.color }}>{selectedService.label}</span>
                  {onLaunchMode && (
                    <button onClick={() => { setOpen(false); onLaunchMode(); }}
                      className="ml-auto text-xs px-2 py-1 rounded-lg font-semibold flex items-center gap-1"
                      style={{ background: selectedService.color, color: "white" }}>
                      <Mic size={10} /> Full Mode
                    </button>
                  )}
                </div>
              )}

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-3">
                {messages.map((msg, i) => (
                  <div key={i} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                    {msg.role === "aria" && (
                      <div className="w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0 mt-0.5"
                        style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)" }}>🤖</div>
                    )}
                    <div className="max-w-[80%] px-3 py-2 rounded-2xl text-xs leading-relaxed"
                      style={{
                        background: msg.role === "user" ? "linear-gradient(135deg, #2563eb, #1d4ed8)" : "#f1f5f9",
                        color: msg.role === "user" ? "white" : "#1e3a5f",
                        borderBottomRightRadius: msg.role === "user" ? 4 : 16,
                        borderBottomLeftRadius: msg.role === "aria" ? 4 : 16,
                      }}>
                      {msg.text}
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="flex justify-start">
                    <div className="w-6 h-6 rounded-full flex items-center justify-center text-sm mr-2 flex-shrink-0"
                      style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)" }}>🤖</div>
                    <div className="px-4 py-2 rounded-2xl" style={{ background: "#f1f5f9" }}>
                      <div className="flex gap-1">
                        {[0, 1, 2].map(i => (
                          <div key={i} className="w-1.5 h-1.5 rounded-full animate-bounce" style={{ background: "#94a3b8", animationDelay: `${i * 0.15}s` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Input */}
              <div className="p-3 flex-shrink-0" style={{ borderTop: "1px solid #e2e8f0" }}>
                <div className="flex gap-2">
                  <input
                    className="flex-1 px-3 py-2 rounded-xl text-sm outline-none"
                    style={{ border: "1px solid #e2e8f0", background: "#f8fafc" }}
                    placeholder="Ask ARIA anything..."
                    value={input}
                    onChange={e => setInput(e.target.value)}
                    onKeyDown={handleKeyDown}
                  />
                  <button onClick={sendMessage} disabled={!input.trim() || loading}
                    className="w-9 h-9 rounded-xl flex items-center justify-center transition-all disabled:opacity-40"
                    style={{ background: "linear-gradient(135deg, #D4AF37, #f97316)" }}>
                    <Zap size={15} color="white" />
                  </button>
                </div>
                <p className="text-center text-xs mt-2" style={{ color: "#cbd5e1" }}>ARIA · Metadamen AI Career OS™</p>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}