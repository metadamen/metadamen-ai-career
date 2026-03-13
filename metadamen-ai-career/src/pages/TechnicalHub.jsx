import React, { useState, useEffect } from "react";
import { createPageUrl } from "@/utils";
import { ArrowRight, Code2 } from "lucide-react";
import AuthGuard from "@/components/auth/AuthGuard";
import { ALL_DSA_MOCK_TESTS } from "@/components/learning/dsaData";
import { base44 } from "@/api/base44Client";
import { getStoredAuthUserId } from "@/lib/studentAuth";
import { computeTechModuleStatusesFromSnapshot } from "@/lib/techStatus";

const MODULES = [
  {
    id: "dsa", emoji: "💻", title: "Data Structures & Algorithms",
    subtitle: "Arrays, Linked Lists, Trees, Graphs, DP, Sorting & more",
    page: "DSACurriculum",
    topics: ["Arrays & Strings", "Linked Lists", "Stacks & Queues", "Trees & BST", "Graphs", "Sorting", "Dynamic Programming", "Hashing", "Heaps & Tries"],
    color: "#2563eb", bg: "#eff6ff", border: "#bfdbfe",
    badge: "11 Topics · 300+ Questions",
  },
  {
    id: "cn", emoji: "🌐", title: "Computer Networks",
    subtitle: "OSI, TCP/IP, Routing (OSPF/BGP), VLANs, Security — for Cisco, Juniper, Brocade",
    page: "CNcurriculum",
    topics: ["OSI & TCP/IP Model", "IP Addressing & Subnetting", "Routing Protocols", "Switching & VLANs", "TCP & UDP", "Network Security"],
    color: "#059669", bg: "#f0fdf4", border: "#bbf7d0",
    badge: "6 Topics · 150+ Questions",
  },
  {
    id: "os", emoji: "⚙️", title: "Operating Systems",
    subtitle: "Process scheduling, Memory management, Deadlocks, File systems",
    page: "OScurriculum",
    topics: ["Process Management & Scheduling", "Memory & Virtual Memory", "Deadlocks & Synchronization", "File Systems & I/O"],
    color: "#7c3aed", bg: "#faf5ff", border: "#e9d5ff",
    badge: "4 Topics · 120+ Questions",
  },
  {
    id: "dbms", emoji: "🗄️", title: "Database Management (DBMS)",
    subtitle: "ER Model, Normalization, ACID, Transactions, Indexing",
    page: "DBMScurriculum",
    topics: ["DBMS Fundamentals & ER Model", "Normalization 1NF–BCNF", "Transactions & Concurrency", "Indexing & Query Optimization"],
    color: "#dc2626", bg: "#fef2f2", border: "#fecaca",
    badge: "4 Topics · 130+ Questions",
  },
  {
    id: "sql", emoji: "📊", title: "SQL Queries Mastery",
    subtitle: "DDL/DML, Joins, Subqueries, Window Functions, CTEs",
    page: "SQLcurriculum",
    topics: ["Getting Started with SQL", "Joins, Subqueries & Advanced SQL"],
    color: "#0891b2", bg: "#ecfeff", border: "#a5f3fc",
    badge: "2 Topics · 80+ Questions",
  },
  {
    id: "c", emoji: "🔵", title: "Basics of C Programming",
    subtitle: "Pointers, arrays, strings, structures, memory management",
    page: "Ccurriculum",
    topics: ["C Fundamentals & Pointers", "Arrays, Strings & Structures"],
    color: "#0369a1", bg: "#f0f9ff", border: "#bae6fd",
    badge: "2 Topics · 70+ Questions",
  },
  {
    id: "oop", emoji: "🟠", title: "OOP Concepts & C++",
    subtitle: "4 pillars, inheritance, polymorphism, STL, templates, smart pointers",
    page: "OOPcurriculum",
    topics: ["OOP Fundamentals & C++", "Templates, STL & Memory Management"],
    color: "#ea580c", bg: "#fff7ed", border: "#fed7aa",
    badge: "2 Topics · 70+ Questions",
  },
];

const STATUS_CONFIG = {
  passed:       { label: "✅ Passed",      bg: "#dcfce7", color: "#16a34a", border: "#86efac" },
  in_progress:  { label: "🔄 In Progress", bg: "#fff7ed", color: "#f97316", border: "#fed7aa" },
  not_started:  { label: "⬜ Not Started", bg: "#f1f5f9", color: "#64748b", border: "#e2e8f0" },
};

function ModuleCard({ mod, status }) {
  const sc = STATUS_CONFIG[status] || STATUS_CONFIG.not_started;
  const borderColor = status === "passed" ? "#86efac" : status === "in_progress" ? "#fed7aa" : mod.border;
  return (
    <div className="bg-white rounded-2xl overflow-hidden card-hover cursor-pointer shadow-sm"
      style={{ border: `2px solid ${borderColor}` }}
      onClick={() => window.location.href = createPageUrl(mod.page)}>
      <div className="p-5">
        <div className="flex items-start gap-4">
          <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0"
            style={{ background: mod.bg, border: `1px solid ${mod.border}` }}>
            {mod.emoji}
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between gap-2">
              <h3 className="font-black text-base leading-tight" style={{ color: "#1e3a5f" }}>{mod.title}</h3>
              <ArrowRight size={16} className="flex-shrink-0 mt-0.5" style={{ color: mod.color }} />
            </div>
            <p className="text-xs mt-1" style={{ color: "#64748b" }}>{mod.subtitle}</p>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: mod.bg, color: mod.color, border: `1px solid ${mod.border}` }}>
                {mod.badge}
              </span>
              <span className="inline-block text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: sc.bg, color: sc.color, border: `1px solid ${sc.border}` }}>
                {sc.label}
              </span>
            </div>
          </div>
        </div>
        <div className="mt-4 flex flex-wrap gap-1.5">
          {mod.topics.slice(0, 4).map(t => (
            <span key={t} className="text-xs px-2 py-0.5 rounded-full"
              style={{ background: "#f1f5f9", color: "#475569" }}>{t}</span>
          ))}
          {mod.topics.length > 4 && (
            <span className="text-xs px-2 py-0.5 rounded-full" style={{ background: mod.bg, color: mod.color }}>
              +{mod.topics.length - 4} more
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

function TechnicalHubInner() {
  const [moduleStatuses, setModuleStatuses] = useState({});

  useEffect(() => {
    const load = async () => {
      try {
        const uid = getStoredAuthUserId();
        if (!uid) return;

        // Load all module statuses from server (source of truth)
        const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
        const report = reports[0];
        const snap = report?.answers_snapshot || {};
        const statuses = computeTechModuleStatusesFromSnapshot(snap, ALL_DSA_MOCK_TESTS);

        // Sync to localStorage for offline use
        localStorage.setItem(`tech_modules_${uid}`, JSON.stringify(statuses));
        setModuleStatuses(statuses);
      } catch (_) {}
    };
    load();
  }, []);

  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8fafc, #eff6ff)" }}>
      <div className="max-w-5xl mx-auto px-4 py-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold"
            style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #bfdbfe" }}>
            <Code2 size={12} /> Technical Interview Preparation
          </div>
          <h1 className="text-3xl sm:text-4xl font-black" style={{ color: "#1e3a5f" }}>
            Technical Learning Hub
          </h1>
          <p className="text-base max-w-xl mx-auto" style={{ color: "#64748b" }}>
            7 comprehensive modules covering every technical subject asked in placements.
            Learn → Practice → Test your knowledge.
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { icon: "📚", label: "Modules", value: "7" },
            { icon: "📖", label: "Total Topics", value: "31" },
            { icon: "❓", label: "Practice Questions", value: "800+" },
            { icon: "📝", label: "Mock Tests", value: "21" },
          ].map(({ icon, label, value }) => (
            <div key={label} className="bg-white rounded-2xl p-4 text-center shadow-sm" style={{ border: "1px solid #e2e8f0" }}>
              <div className="text-2xl mb-1">{icon}</div>
              <p className="text-2xl font-black" style={{ color: "#2563eb" }}>{value}</p>
              <p className="text-xs" style={{ color: "#94a3b8" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Module Cards */}
        <div className="space-y-3">
          <h2 className="text-lg font-black" style={{ color: "#1e3a5f" }}>Choose a Module to Start</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {MODULES.map(mod => <ModuleCard key={mod.id} mod={mod} status={moduleStatuses[mod.id] || "not_started"} />)}
          </div>
        </div>

        {/* Tip Banner */}
        <div className="rounded-2xl p-5 text-center" style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)", boxShadow: "0 8px 32px rgba(37,99,235,0.3)" }}>
          <p className="text-white font-bold text-base">💡 Pro Tip</p>
          <p className="text-white/80 text-sm mt-1">
            Complete each topic's lessons, take all 3 practice tests, then attempt the timed mock tests.
            Score 70%+ on all mocks to master the module!
          </p>
        </div>
      </div>
    </div>
  );
}

export default function TechnicalHub() {
  return <AuthGuard><TechnicalHubInner /></AuthGuard>;
}
