import React, { useState } from "react";
import { Users, ChevronLeft, Star, Briefcase, MapPin, MessageSquare, UserCheck } from "lucide-react";
import { createPageUrl } from "@/utils";

const MENTORS = [
  { id: "1", full_name: "Priya Sharma", company: "Google", designation: "Senior SWE", expertise: ["DSA", "System Design", "FAANG Prep"], years_experience: 7, bio: "Ex-Amazon, now at Google. Helped 50+ students crack FAANG. Specializes in technical interviews.", availability: "Available", rating: 4.9, students_assigned: 12, avatar: "PS" },
  { id: "2", full_name: "Rahul Gupta", company: "Microsoft", designation: "SDE-2", expertise: ["Web Dev", "System Design", "Communication"], years_experience: 5, bio: "Microsoft SDET turned SDE. Focus on holistic interview preparation and communication skills.", availability: "Limited", rating: 4.7, students_assigned: 8, avatar: "RG" },
  { id: "3", full_name: "Anjali Singh", company: "Flipkart", designation: "Product Engineer", expertise: ["Problem Solving", "Aptitude", "HR Rounds"], years_experience: 4, bio: "Flipkart SDE with expertise in aptitude and placement training. Campus hiring mentor.", availability: "Available", rating: 4.8, students_assigned: 15, avatar: "AS" },
  { id: "4", full_name: "Vikram Nair", company: "Razorpay", designation: "Staff Engineer", expertise: ["Fintech", "APIs", "System Design", "DSA"], years_experience: 9, bio: "Staff Engineer at Razorpay. Previously Swiggy. Deep expertise in backend systems and fintech.", availability: "Unavailable", rating: 5.0, students_assigned: 5, avatar: "VN" },
];

const AVAILABILITY_COLORS = { Available: "#10b981", Limited: "#f59e0b", Unavailable: "#ef4444" };
const EXPERT_COLORS = ["#6366f1", "#06b6d4", "#a855f7", "#10b981", "#f59e0b"];

export default function MentorHub() {
  const [selected, setSelected] = useState(null);
  const [requested, setRequested] = useState([]);

  const handleRequest = (mentorId) => {
    setRequested((prev) => [...prev, mentorId]);
  };

  return (
    <div className="min-h-screen p-6" style={{ background: "var(--surface)" }}>
      <div className="max-w-6xl mx-auto space-y-6">

        {/* Header */}
        <div className="flex items-center gap-4">
          <a href={createPageUrl("Dashboard")} className="p-2 rounded-xl glass hover:bg-white/5 transition-colors">
            <ChevronLeft size={18} style={{ color: "#818cf8" }} />
          </a>
          <div>
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
              <Users size={20} style={{ color: "#10b981" }} /> Mentor Hub
            </h1>
            <p className="text-xs text-gray-500">Connect with industry professionals for personalized guidance</p>
          </div>
        </div>

        {/* Banner */}
        <div className="rounded-2xl p-6" style={{ background: "linear-gradient(135deg, rgba(16,185,129,0.15), rgba(6,182,212,0.1))", border: "1px solid rgba(16,185,129,0.2)" }}>
          <div className="flex items-center gap-4">
            <span className="text-4xl">🤝</span>
            <div>
              <h2 className="font-semibold text-white">Human Intelligence + AI Power</h2>
              <p className="text-sm text-gray-400 mt-1">AI prepares you. Mentors refine you. Industry professionals review your mock sessions and provide real-world context that no AI can replace.</p>
            </div>
          </div>
        </div>

        {/* Mentor Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {MENTORS.map((mentor) => (
            <div key={mentor.id} className="glass rounded-2xl p-6 card-hover space-y-4">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-lg font-bold"
                    style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}>
                    {mentor.avatar}
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{mentor.full_name}</h3>
                    <div className="flex items-center gap-1 text-xs text-gray-500 mt-0.5">
                      <Briefcase size={10} />
                      <span>{mentor.designation} @ {mentor.company}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs mt-0.5">
                      <Star size={10} style={{ color: "#f59e0b", fill: "#f59e0b" }} />
                      <span style={{ color: "#f59e0b" }}>{mentor.rating}</span>
                      <span className="text-gray-500 ml-1">· {mentor.years_experience}yr exp</span>
                    </div>
                  </div>
                </div>
                <span className="text-xs px-2 py-1 rounded-full" style={{ background: `${AVAILABILITY_COLORS[mentor.availability]}15`, color: AVAILABILITY_COLORS[mentor.availability] }}>
                  {mentor.availability}
                </span>
              </div>

              <p className="text-sm text-gray-400 leading-relaxed">{mentor.bio}</p>

              <div className="flex flex-wrap gap-2">
                {mentor.expertise.map((e, i) => (
                  <span key={e} className="text-xs px-2 py-1 rounded-lg" style={{ background: `${EXPERT_COLORS[i % EXPERT_COLORS.length]}15`, color: EXPERT_COLORS[i % EXPERT_COLORS.length] }}>
                    {e}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <UserCheck size={12} /> {mentor.students_assigned} students
                </span>
                <div className="flex gap-2">
                  <button className="px-3 py-2 rounded-xl text-xs glass hover:bg-white/10 transition-all"
                    style={{ color: "#818cf8" }} onClick={() => setSelected(mentor)}>
                    <MessageSquare size={12} className="inline mr-1" /> View Profile
                  </button>
                  <button
                    disabled={mentor.availability === "Unavailable" || requested.includes(mentor.id)}
                    onClick={() => handleRequest(mentor.id)}
                    className="px-3 py-2 rounded-xl text-xs font-semibold transition-all hover:opacity-90 disabled:opacity-40"
                    style={{ background: requested.includes(mentor.id) ? "rgba(16,185,129,0.2)" : "linear-gradient(135deg, #6366f1, #06b6d4)", color: requested.includes(mentor.id) ? "#10b981" : "white" }}
                  >
                    {requested.includes(mentor.id) ? "✓ Requested" : "Request Mentorship"}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Profile Modal */}
      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ background: "rgba(0,0,0,0.7)", backdropFilter: "blur(8px)" }}
          onClick={() => setSelected(null)}>
          <div className="glass rounded-3xl p-8 max-w-lg w-full space-y-5" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-xl font-bold"
                style={{ background: "linear-gradient(135deg, #6366f1, #06b6d4)", color: "white" }}>
                {selected.avatar}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">{selected.full_name}</h2>
                <p className="text-sm text-gray-500">{selected.designation} @ {selected.company}</p>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">{selected.bio}</p>
            <div>
              <p className="text-xs text-gray-500 uppercase tracking-wider mb-2">Expertise</p>
              <div className="flex flex-wrap gap-2">
                {selected.expertise.map((e, i) => (
                  <span key={e} className="text-sm px-3 py-1.5 rounded-xl" style={{ background: `${EXPERT_COLORS[i % EXPERT_COLORS.length]}15`, color: EXPERT_COLORS[i % EXPERT_COLORS.length] }}>{e}</span>
                ))}
              </div>
            </div>
            <button onClick={() => setSelected(null)} className="w-full py-3 rounded-2xl glass text-gray-400 hover:text-white transition-colors">Close</button>
          </div>
        </div>
      )}
    </div>
  );
}