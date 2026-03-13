import React from "react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer, Tooltip } from "recharts";

const SKILL_LABELS = {
  dsa: "DSA",
  system_design: "System Design",
  communication: "Communication",
  aptitude: "Aptitude",
  domain_knowledge: "Domain",
  problem_solving: "Problem Solving"
};

export default function SkillRadar({ skills = {} }) {
  const data = Object.entries(SKILL_LABELS).map(([key, label]) => ({
    subject: label,
    score: skills[key] || 0,
    fullMark: 100
  }));

  return (
    <ResponsiveContainer width="100%" height={240}>
      <RadarChart data={data}>
        <PolarGrid stroke="rgba(99,102,241,0.15)" />
        <PolarAngleAxis
          dataKey="subject"
          tick={{ fill: "#8b8bac", fontSize: 11 }}
        />
        <Radar
          name="Skills"
          dataKey="score"
          stroke="#6366f1"
          fill="#6366f1"
          fillOpacity={0.2}
          strokeWidth={2}
        />
        <Tooltip
          contentStyle={{
            background: "#1e1e35",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: "8px",
            color: "#f0f0ff"
          }}
        />
      </RadarChart>
    </ResponsiveContainer>
  );
}