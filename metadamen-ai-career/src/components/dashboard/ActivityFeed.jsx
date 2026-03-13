import React from "react";
import { CheckCircle2, Zap, Star, BookOpen, Code2, MessageSquare } from "lucide-react";

const ACTIVITY_ICONS = {
  interview: { icon: MessageSquare, color: "#6366f1" },
  coding: { icon: Code2, color: "#06b6d4" },
  learning: { icon: BookOpen, color: "#a855f7" },
  badge: { icon: Star, color: "#f59e0b" },
  milestone: { icon: Zap, color: "#10b981" },
  default: { icon: CheckCircle2, color: "#8b8bac" }
};

const SAMPLE_ACTIVITIES = [
  { type: "interview", text: "Completed Technical Interview Simulation", time: "2h ago", xp: "+40 XP" },
  { type: "coding", text: "Solved: Two Sum (Easy)", time: "5h ago", xp: "+15 XP" },
  { type: "badge", text: "Earned 'DSA Warrior' badge", time: "1d ago", xp: "+100 XP" },
  { type: "learning", text: "Completed System Design Module 2", time: "2d ago", xp: "+30 XP" },
  { type: "milestone", text: "Reached Level 5 – Career Pioneer", time: "3d ago", xp: "+200 XP" },
];

export default function ActivityFeed({ activities = SAMPLE_ACTIVITIES }) {
  return (
    <div className="space-y-3">
      {activities.map((a, i) => {
        const { icon: Icon, color } = ACTIVITY_ICONS[a.type] || ACTIVITY_ICONS.default;
        return (
          <div key={i} className="flex items-center gap-3 p-3 rounded-xl hover:bg-white/5 transition-colors cursor-default">
            <div className="rounded-lg p-2 flex-shrink-0" style={{ background: `${color}15` }}>
              <Icon size={14} style={{ color }} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-200 truncate">{a.text}</p>
              <p className="text-xs text-gray-500 mt-0.5">{a.time}</p>
            </div>
            <span className="text-xs font-semibold flex-shrink-0" style={{ color: "#10b981" }}>{a.xp}</span>
          </div>
        );
      })}
    </div>
  );
}