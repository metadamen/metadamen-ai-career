import React, { useState } from "react";
import { base44 } from "@/api/base44Client";
import { Mail, Phone, MapPin, Send, CheckCircle2, MessageSquare, Clock, Linkedin, Instagram, Twitter } from "lucide-react";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) { setError("Please fill in all required fields."); return; }
    setError("");
    setLoading(true);
    await base44.integrations.Core.SendEmail({
      to: "support@metadamen.com",
      subject: `[Contact Form] ${form.subject || "New Enquiry"} — ${form.name}`,
      body: `Name: ${form.name}\nEmail: ${form.email}\nPhone: ${form.phone || "N/A"}\nSubject: ${form.subject || "N/A"}\n\nMessage:\n${form.message}`,
    });
    setLoading(false);
    setSubmitted(true);
  };

  const INFO = [
    { icon: Mail, label: "Email Us", value: "contact@metadamen.com", sub: "We reply within 24 hours" },
    { icon: Phone, label: "Call Us", value: "+91 91485 15337", sub: "Mon–Sat, 9 AM – 6 PM IST" },
    { icon: MapPin, label: "Location", value: "Whitefield, Bangalore", sub: "Gopalan Atlantis, ECC Road, 560066" },
    { icon: Clock, label: "Support Hours", value: "24/7 Available", sub: "Always here to help" },
  ];

  const SUBJECTS = [
    "General Inquiry",
    "Career Diagnostic Enquiry",
    "Interview Preparation Help",
    "Mentorship / Coaching",
    "Technical Support",
    "Partnership / Collaboration",
    "Feedback & Suggestions",
    "Other",
  ];

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #fff7ed 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">

        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold"
            style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
            <MessageSquare size={14} /> Get In Touch
          </div>
          <h1 className="text-4xl font-black" style={{ color: "#1e3a5f" }}>Contact Us</h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#64748b" }}>
            Have a question about your career journey? We're here to help you diagnose, develop, and dominate your placement goals.
          </p>
        </div>

        {/* Info Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {INFO.map(({ icon: Icon, label, value, sub }) => (
            <div key={label} className="bg-white rounded-2xl p-5 text-center space-y-2 shadow-sm card-hover"
              style={{ border: "1px solid #e2e8f0" }}>
              <div className="w-10 h-10 rounded-xl flex items-center justify-center mx-auto"
                style={{ background: "linear-gradient(135deg, #fff7ed, #eff6ff)" }}>
                <Icon size={18} style={{ color: "#f97316" }} />
              </div>
              <p className="text-xs font-semibold uppercase tracking-wide" style={{ color: "#94a3b8" }}>{label}</p>
              <p className="font-bold text-sm" style={{ color: "#1e3a5f" }}>{value}</p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>{sub}</p>
            </div>
          ))}
        </div>

        {/* Form + Side Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Side Panel */}
          <div className="space-y-5">
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-4" style={{ border: "1px solid #e2e8f0" }}>
              <h3 className="font-black text-base" style={{ color: "#1e3a5f" }}>Why Reach Out?</h3>
              {[
                { emoji: "🎯", title: "Career Guidance", desc: "Get expert advice on your placement strategy" },
                { emoji: "🧠", title: "CRI Assessment", desc: "Understand your Career Readiness Index better" },
                { emoji: "💼", title: "Interview Prep", desc: "Book ARIA mock interview sessions" },
                { emoji: "📚", title: "Learning Paths", desc: "Get a personalized skill development roadmap" },
              ].map(({ emoji, title, desc }) => (
                <div key={title} className="flex items-start gap-3">
                  <span className="text-xl flex-shrink-0">{emoji}</span>
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#1e3a5f" }}>{title}</p>
                    <p className="text-xs" style={{ color: "#64748b" }}>{desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div className="bg-white rounded-2xl p-6 shadow-sm space-y-3" style={{ border: "1px solid #e2e8f0" }}>
              <h3 className="font-black text-sm" style={{ color: "#1e3a5f" }}>Follow Us</h3>
              {[
                { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com", color: "#0077b5" },
                { icon: Instagram, label: "Instagram", href: "https://instagram.com", color: "#e1306c" },
                { icon: Twitter, label: "Twitter / X", href: "https://twitter.com", color: "#1da1f2" },
              ].map(({ icon: Icon, label, href, color }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all hover:opacity-80"
                  style={{ background: color + "10", border: `1px solid ${color}25` }}>
                  <Icon size={16} style={{ color }} />
                  <span className="text-sm font-semibold" style={{ color: "#1e3a5f" }}>{label}</span>
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-2xl p-7 shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-5 py-16">
                <div className="w-20 h-20 rounded-full flex items-center justify-center"
                  style={{ background: "#dcfce7" }}>
                  <CheckCircle2 size={40} style={{ color: "#16a34a" }} />
                </div>
                <div>
                  <h3 className="text-2xl font-black" style={{ color: "#1e3a5f" }}>Message Sent!</h3>
                  <p className="text-sm mt-2" style={{ color: "#64748b" }}>
                    Thank you, <strong>{form.name}</strong>! We've received your message and will get back to you within 24 hours.
                  </p>
                </div>
                <button onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", subject: "", message: "" }); }}
                  className="px-6 py-2.5 rounded-xl text-sm font-semibold text-white transition-all hover:opacity-90"
                  style={{ background: "linear-gradient(135deg, #f97316, #2563eb)" }}>
                  Send Another Message
                </button>
              </div>
            ) : (
              <>
                <h3 className="font-black text-lg mb-5" style={{ color: "#1e3a5f" }}>Send Us a Message</h3>
                {error && (
                  <div className="mb-4 px-4 py-3 rounded-xl text-sm font-medium" style={{ background: "#fee2e2", color: "#dc2626", border: "1px solid #fecaca" }}>
                    {error}
                  </div>
                )}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold" style={{ color: "#374151" }}>Full Name <span style={{ color: "#dc2626" }}>*</span></label>
                      <input name="name" value={form.name} onChange={handleChange} placeholder="Your name"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{ border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#1e3a5f" }}
                        onFocus={e => e.target.style.borderColor = "#f97316"}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold" style={{ color: "#374151" }}>Email Address <span style={{ color: "#dc2626" }}>*</span></label>
                      <input name="email" type="email" value={form.email} onChange={handleChange} placeholder="your@email.com"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{ border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#1e3a5f" }}
                        onFocus={e => e.target.style.borderColor = "#f97316"}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold" style={{ color: "#374151" }}>Phone Number <span style={{ color: "#94a3b8" }}>(Optional)</span></label>
                      <input name="phone" value={form.phone} onChange={handleChange} placeholder="+91 XXXXX XXXXX"
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{ border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#1e3a5f" }}
                        onFocus={e => e.target.style.borderColor = "#f97316"}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs font-semibold" style={{ color: "#374151" }}>Subject</label>
                      <select name="subject" value={form.subject} onChange={handleChange}
                        className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all"
                        style={{ border: "1.5px solid #e2e8f0", background: "#f8fafc", color: form.subject ? "#1e3a5f" : "#94a3b8" }}
                        onFocus={e => e.target.style.borderColor = "#f97316"}
                        onBlur={e => e.target.style.borderColor = "#e2e8f0"}>
                        <option value="">Select type</option>
                        {SUBJECTS.map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold" style={{ color: "#374151" }}>Message <span style={{ color: "#dc2626" }}>*</span></label>
                    <textarea name="message" value={form.message} onChange={handleChange} rows={5}
                      placeholder="How can we help you?"
                      className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all resize-none"
                      style={{ border: "1.5px solid #e2e8f0", background: "#f8fafc", color: "#1e3a5f" }}
                      onFocus={e => e.target.style.borderColor = "#f97316"}
                      onBlur={e => e.target.style.borderColor = "#e2e8f0"} />
                  </div>

                  <button type="submit" disabled={loading}
                    className="w-full py-3.5 rounded-xl font-bold text-sm text-white flex items-center justify-center gap-2 transition-all hover:opacity-90 disabled:opacity-60"
                    style={{ background: "linear-gradient(135deg, #f97316, #2563eb)", boxShadow: "0 4px 16px rgba(249,115,22,0.35)" }}>
                    {loading ? (
                      <><div className="w-4 h-4 rounded-full border-2 border-white border-t-transparent animate-spin" /> Sending...</>
                    ) : (
                      <><Send size={16} /> Send Message</>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}