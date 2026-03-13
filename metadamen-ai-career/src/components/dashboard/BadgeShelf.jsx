import React from "react";

const ALL_BADGES = [
  { id: "dsa_warrior", label: "DSA Warrior", icon: "⚔️", color: "#6366f1", desc: "Solved 50+ DSA problems" },
  { id: "interview_ace", label: "Interview Ace", icon: "🎯", color: "#06b6d4", desc: "Scored 90+ in mock interview" },
  { id: "streak_7", label: "7-Day Streak", icon: "🔥", color: "#f59e0b", desc: "Practiced 7 days in a row" },
  { id: "system_design", label: "Architect", icon: "🏗️", color: "#a855f7", desc: "Mastered system design basics" },
  { id: "communicator", label: "Communicator", icon: "🗣️", color: "#10b981", desc: "Aced HR round simulation" },
  { id: "first_blood", label: "First Blood", icon: "🩸", color: "#ef4444", desc: "First coding challenge" },
  { id: "mentor_star", label: "Mentor Star", icon: "⭐", color: "#f59e0b", desc: "Rated 5/5 by mentor" },
  { id: "hire_ready", label: "Hire Ready", icon: "🚀", color: "#10b981", desc: "CRI crossed 80%" },
];

export default function BadgeShelf({ earnedBadges = ["dsa_warrior", "streak_7", "first_blood"] }) {
  return (
    <div className="grid grid-cols-4 gap-3">
      {ALL_BADGES.map((badge) => {
        const earned = earnedBadges.includes(badge.id);
        return (
          <div
            key={badge.id}
            title={badge.desc}
            className={`flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all cursor-default ${
              earned ? "glass card-hover" : "opacity-30"
            }`}
            style={earned ? { borderColor: `${badge.color}40` } : {}}
          >
            <span className="text-2xl">{badge.icon}</span>
            <span className="text-xs text-center leading-tight" style={{ color: earned ? badge.color : "#555" }}>
              {badge.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}