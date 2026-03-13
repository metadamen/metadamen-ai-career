import React from "react";
import { createPageUrl } from "@/utils";
import { Link } from "react-router-dom";
import { Heart, BarChart2, Briefcase, Lightbulb, Target, Eye, ArrowRight, Users, Building2, TrendingUp, GraduationCap } from "lucide-react";

const STATS = [
  { icon: Users, value: "10,000+", label: "Students Trained" },
  { icon: Building2, value: "500+", label: "Partner Companies" },
  { icon: TrendingUp, value: "85%", label: "Placement Rate" },
  { icon: GraduationCap, value: "50+", label: "Universities" },
];

const VALUES = [
  {
    icon: Heart,
    title: "Student-First Approach",
    desc: "Every decision we make is centered around maximizing student success and career readiness.",
    color: "#f97316",
    bg: "#fff7ed",
  },
  {
    icon: BarChart2,
    title: "Data-Driven Personalization",
    desc: "We use advanced analytics to create personalized learning paths for each student.",
    color: "#2563eb",
    bg: "#eff6ff",
  },
  {
    icon: Briefcase,
    title: "Industry Connection",
    desc: "Bridging the gap between academic learning and industry requirements.",
    color: "#059669",
    bg: "#f0fdf4",
  },
  {
    icon: Lightbulb,
    title: "Continuous Innovation",
    desc: "Constantly evolving our curriculum based on market trends and employer feedback.",
    color: "#7c3aed",
    bg: "#f5f3ff",
  },
];

export default function AboutUs() {
  return (
    <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #f8fafc 0%, #eff6ff 50%, #fff7ed 100%)" }}>
      <div className="max-w-6xl mx-auto px-4 py-12 space-y-16">

        {/* Hero */}
        <div className="text-center space-y-5 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest"
            style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
            About Metadamen
          </div>
          <h1 className="text-4xl sm:text-5xl font-black leading-tight" style={{ color: "#1e3a5f" }}>
            Transforming Students into{" "}
            <span className="gradient-text">Industry-Ready</span>{" "}
            Professionals
          </h1>
          <p className="text-base sm:text-lg" style={{ color: "#64748b" }}>
            India's first Career Readiness Operating System™ that diagnoses, builds, and proves your career readiness through data-driven personalized learning.
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="bg-white rounded-2xl p-6 text-center shadow-sm card-hover"
              style={{ border: "1px solid #e2e8f0" }}>
              <div className="w-11 h-11 rounded-xl flex items-center justify-center mx-auto mb-3"
                style={{ background: "linear-gradient(135deg, #fff7ed, #eff6ff)" }}>
                <Icon size={20} style={{ color: "#f97316" }} />
              </div>
              <p className="text-3xl font-black" style={{ color: "#1e3a5f" }}>{value}</p>
              <p className="text-xs font-semibold mt-1" style={{ color: "#64748b" }}>{label}</p>
            </div>
          ))}
        </div>

        {/* Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: "#eff6ff", color: "#2563eb", border: "1px solid #dbeafe" }}>
              Our Story
            </div>
            <h2 className="text-3xl font-black" style={{ color: "#1e3a5f" }}>How It All Began</h2>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              Metadamen was born from a simple observation: thousands of talented students graduate every year, but many struggle to transition into meaningful careers. The gap wasn't in their potential—it was in the lack of structured, personalized career preparation.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              We created the <strong style={{ color: "#f97316" }}>Career Readiness OS™</strong>—a comprehensive platform that doesn't just teach skills, but diagnoses gaps, builds competencies systematically, and provides measurable proof of readiness through our unique assessment framework.
            </p>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              Today, we partner with universities and students across India, transforming the placement preparation landscape with data-driven insights and personalized learning paths.
            </p>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold"
              style={{ background: "linear-gradient(135deg, #fff7ed, #eff6ff)", color: "#1e3a5f", border: "1px solid #e2e8f0" }}>
              🗓️ Founded in <strong className="ml-1">2019</strong>
            </div>
          </div>

          {/* Visual card */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-lg"
              style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)", minHeight: 320 }}>
              <img
                src="https://qtrypzzcjebvfcihiynt.supabase.co/storage/v1/object/public/base44-prod/public/69a320ac7bb7bb4bc8619cc8/b5553b98c_generated_image.png"
                alt="Team collaboration"
                className="w-full h-72 object-cover"
              />
              <div className="absolute inset-0 flex items-end p-6" style={{ background: "linear-gradient(to top, rgba(30,58,95,0.7) 0%, transparent 60%)" }}>
                <div className="text-white space-y-1">
                  <p className="text-2xl font-black">Team Collaboration</p>
                  <p className="text-sm opacity-80">Building India's career-ready generation</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Values */}
        <div className="space-y-7">
          <div className="text-center space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold"
              style={{ background: "#fff7ed", color: "#f97316", border: "1px solid #fed7aa" }}>
              Our Values
            </div>
            <h2 className="text-3xl font-black" style={{ color: "#1e3a5f" }}>The Principles That Guide Us</h2>
            <p className="text-sm" style={{ color: "#64748b" }}>The principles that guide everything we do at Metadamen</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {VALUES.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className="bg-white rounded-2xl p-6 shadow-sm card-hover space-y-3"
                style={{ border: "1px solid #e2e8f0" }}>
                <div className="w-11 h-11 rounded-xl flex items-center justify-center"
                  style={{ background: bg }}>
                  <Icon size={20} style={{ color }} />
                </div>
                <h3 className="font-bold text-sm" style={{ color: "#1e3a5f" }}>{title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#64748b" }}>{desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-2xl p-8 space-y-4"
            style={{ background: "linear-gradient(135deg, #1e3a5f, #2563eb)", color: "white" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(255,255,255,0.15)" }}>
              <Target size={22} style={{ color: "#f97316" }} />
            </div>
            <h3 className="text-xl font-black">Our Mission</h3>
            <p className="text-sm leading-relaxed opacity-85">
              To empower every student with measurable career readiness through personalized, data-driven learning experiences that bridge the gap between education and employment.
            </p>
          </div>
          <div className="rounded-2xl p-8 space-y-4"
            style={{ background: "linear-gradient(135deg, #fff7ed, #fef3e8)", border: "1px solid #fed7aa" }}>
            <div className="w-11 h-11 rounded-xl flex items-center justify-center"
              style={{ background: "rgba(249,115,22,0.12)" }}>
              <Eye size={22} style={{ color: "#f97316" }} />
            </div>
            <h3 className="text-xl font-black" style={{ color: "#1e3a5f" }}>Our Vision</h3>
            <p className="text-sm leading-relaxed" style={{ color: "#64748b" }}>
              To become India's most trusted career readiness platform, where every student has access to world-class placement preparation and every employer can find job-ready talent.
            </p>
          </div>
        </div>

        {/* CTA */}
        <div className="rounded-2xl p-10 text-center space-y-5"
          style={{ background: "linear-gradient(135deg, #1e3a5f 0%, #2563eb 60%, #f97316 100%)", color: "white" }}>
          <h2 className="text-3xl font-black">Ready to Transform Your Career?</h2>
          <p className="text-sm opacity-85 max-w-lg mx-auto">
            Join thousands of students who are already on their journey to career success
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link to={createPageUrl("CareerDiagnostic")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "#f97316", color: "white", boxShadow: "0 4px 16px rgba(249,115,22,0.4)" }}>
              Get Started Free <ArrowRight size={15} />
            </Link>
            <Link to={createPageUrl("Contact")}
              className="flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm transition-all hover:opacity-90"
              style={{ background: "rgba(255,255,255,0.15)", color: "white", border: "1px solid rgba(255,255,255,0.3)" }}>
              Contact Us
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}