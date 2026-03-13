import React, { useState, useEffect } from "react";
import { base44 } from "@/api/base44Client";
import { createPageUrl } from "@/utils";
import AuthGuard from "@/components/auth/AuthGuard";
import FreeModulePopup from "@/components/dashboard/FreeModulePopup";
import CRIEngineHeader from "@/components/dashboard/CRIEngineHeader";
import CRIGaugeCard from "@/components/dashboard/CRIGaugeCard";
import CRIProgressTimeline from "@/components/dashboard/CRIProgressTimeline";
import ScoreBreakdown from "@/components/dashboard/ScoreBreakdown";
import NextActionPanel from "@/components/dashboard/NextActionPanel";
import ProjectedCRI from "@/components/dashboard/ProjectedCRI";
import NoCRIState from "@/components/dashboard/NoCRIState";
import CareerRoadmap from "@/components/dashboard/CareerRoadmap";
import CRIStarsPanel from "@/components/dashboard/CRIStarsPanel";
import CRIRetakePrompt from "@/components/dashboard/CRIRetakePrompt";
import ModuleProgressBar from "@/components/dashboard/ModuleProgressBar";
import MasterCelebration from "@/components/dashboard/MasterCelebration";
import CRIGrowthChart from "@/components/dashboard/CRIGrowthChart";
import CRIBeforeAfterCard from "@/components/dashboard/CRIBeforeAfterCard";
import PlacementProbabilityGauge from "@/components/dashboard/PlacementProbabilityGauge";
import { ALL_DSA_MOCK_TESTS } from "@/components/learning/dsaData";
import { computeTechModuleStatusesFromSnapshot, isAllTechModulesPassed, TECH_MODULE_IDS } from "@/lib/techStatus";
import { calculateCRI } from "@/lib/criCalculator";

function DashboardInner() {
  const [student, setStudent] = useState(null);
  const [studentRecord, setStudentRecord] = useState(null);
  const [criReports, setCriReports] = useState([]);
  const [showFreeModule, setShowFreeModule] = useState(false);
  const [loading, setLoading] = useState(true);
  const [criData, setCriData] = useState(null);
  const [retakePromptModule, setRetakePromptModule] = useState(null); // key of just-passed module
  const [showMasterCelebration, setShowMasterCelebration] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("auth_user");
    const token = localStorage.getItem("auth_token");

    if (!token || !raw) {
      window.location.href = createPageUrl("Landing");
      return;
    }

    const u = JSON.parse(raw);
    const userId = u.user_id || u.id || u.email;

    setStudent({
      full_name: u.fullName || u.name || "Student",
      id: userId,
      email: u.email,
      college: u.college || "",
    });

    // Show welcome modal for first-time visitors (will also show if no CRI — see below after reports load)
    if (u.isFirstDashboardVisit !== false) {
      localStorage.setItem("auth_user", JSON.stringify({ ...u, isFirstDashboardVisit: false }));
    }

    // Load CRI reports - try both user_id and email as fallback
    loadCRIReports(userId, u.email);
    // Load student entity record for module statuses
    loadStudentRecord(u.email);
  }, []);

  const loadStudentRecord = async (email) => {
    try {
      const records = await base44.entities.Student.filter({ email }, "-created_date", 1);
      if (records && records.length > 0) setStudentRecord(records[0]);
    } catch (_) {}
  };

  // Called externally (e.g. from mock test completions) to check if a module just passed
  const checkAndUpdateModuleStatus = async (moduleKey, avgScore) => {
    if (!studentRecord) return;
    const statusField = `${moduleKey}_status`;
    const starField = `${moduleKey}_star`;
    const pointsField = `${moduleKey}_points`;
    const STARS = { aptitude: 1, technical: 2, communication: 1, hr: 1 };
    const POINTS = { aptitude: 30, technical: 40, communication: 15, hr: 15 };
    if (avgScore >= 88 && studentRecord[statusField] !== "passed") {
      const update = {
        [statusField]: "passed",
        [starField]: STARS[moduleKey] || 1,
        [pointsField]: POINTS[moduleKey] || 15,
      };
      const newTotalStars = (studentRecord.total_stars || 0) + (STARS[moduleKey] || 1);
      const newTotalPoints = (studentRecord.total_points || 0) + (POINTS[moduleKey] || 15);
      update.total_stars = newTotalStars;
      update.total_points = newTotalPoints;
      try {
        await base44.entities.Student.update(studentRecord.id, update);
        const updatedRecord = { ...studentRecord, ...update };
        setStudentRecord(updatedRecord);
        setRetakePromptModule(moduleKey); // trigger CRI retake popup
        setShowMasterCelebration(true); // always show celebration on any module pass
      } catch (_) {}
    }
  };

  const loadCRIReports = async (userId, email) => {
    try {
      // Try by user_id first
      let reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 10);
      // If nothing, try by email (fallback for legacy records)
      if ((!reports || reports.length === 0) && email && email !== userId) {
        reports = await base44.entities.CRIReport.filter({ user_id: email }, "-created_date", 10);
      }
      const loaded = reports || [];
      setCriReports(loaded);

      // Derive CRI locally from the latest report (avoids backend functions).
      const latest = loaded?.[0] || null;
      if (latest) {
        const scores = {
          aptitude: latest.aptitude_score || 0,
          technical: latest.technical_score || 0,
          communication: latest.communication_score || 0,
          hr: latest.behavioral_score || 0,
        };
        const cri = calculateCRI(scores);
        setCriData(cri);

        // Persist CRI fields back to the report if they're missing.
        if (latest.id && (latest.cri_points == null || latest.cri_stars == null || latest.module_cri == null)) {
          base44.entities.CRIReport.update(latest.id, {
            overall_cri: cri.total_points ?? (latest.overall_cri || 0),
            cri_points: cri.total_points ?? 0,
            cri_stars: cri.total_stars ?? 0,
            placement_ready: cri.placement_ready ?? false,
            module_cri: cri.modules ?? {},
          }).catch(() => {});
        }
      } else {
        setCriData(null);
      }

      // Show the welcome/diagnostic popup if user has no CRI report at all
      if (!loaded || loaded.length === 0) {
        setShowFreeModule(true);
      }
    } catch (e) {
      setCriReports([]);
    }
    setLoading(false);
  };

  // Subscribe to live CRI updates — reload dashboard immediately when a new report is saved
  useEffect(() => {
    if (!student) return;
    const unsub = base44.entities.CRIReport.subscribe((event) => {
      if (event.type === "create") {
        loadCRIReports(student.id, student.email);
      }
    });
    return unsub;
  }, [student]);

  // Auto-check module pass conditions when both CRI report and student record are loaded
  useEffect(() => {
    if (!studentRecord || criReports.length === 0) return;
    const latest = criReports[0];
    const checks = [
      { key: "aptitude",      score: latest.aptitude_score || 0 },
      { key: "technical",     score: latest.technical_score || 0 },
      { key: "communication", score: latest.communication_score || 0 },
      { key: "hr",            score: latest.behavioral_score || 0 },
    ];
    checks.forEach(({ key, score }) => {
      if (score >= 88 && studentRecord[`${key}_status`] !== "passed") {
        checkAndUpdateModuleStatus(key, score);
      }
    });

    // Also check if all 7 tech sub-modules are passed via server snapshot (fallback to localStorage)
    checkTechModulesFromStorage();

    // Aptitude module can be qualified via module mocks even before Student status is updated
    if (latest?.aptitude_module_qualified && studentRecord?.aptitude_status !== "passed") {
      checkAndUpdateModuleStatus("aptitude", 92);
    }
  }, [studentRecord, criReports]);

  const checkTechModulesFromStorage = async () => {
    try {
      if (!student) return;
      const uid = student.id || student.email;
      if (!uid) return;

      // Prefer server snapshot (cross-device safe)
      const reportWithSnap = criReports.find(r => r?.answers_snapshot && Object.keys(r.answers_snapshot || {}).length > 0);
      if (reportWithSnap) {
        const snap = reportWithSnap.answers_snapshot || {};
        const statuses = computeTechModuleStatusesFromSnapshot(snap, ALL_DSA_MOCK_TESTS);

        // Keep local cache in sync for other pages that still read it
        localStorage.setItem(`tech_modules_${uid}`, JSON.stringify(statuses));

        const allPassed = isAllTechModulesPassed(statuses);
        if (allPassed && studentRecord && studentRecord.technical_status !== "passed") {
          await checkAndUpdateModuleStatus("technical", 92);
        }
        return;
      }

      // Fallback to device-local cache if no server snapshot is available
      const raw = localStorage.getItem(`tech_modules_${uid}`);
      if (!raw) return;
      const techMods = JSON.parse(raw);
      const allPassed = TECH_MODULE_IDS.every(id => techMods[id] === "passed");
      if (allPassed && studentRecord && studentRecord.technical_status !== "passed") {
        await checkAndUpdateModuleStatus("technical", 92);
      }
    } catch (_) {}
  };

  if (!student || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center" style={{ background: "#f0f4ff" }}>
        <div className="text-center space-y-3">
          <div className="w-12 h-12 border-4 border-t-orange-500 border-blue-200 rounded-full animate-spin mx-auto" />
          <p style={{ color: "#64748b" }}>Loading your dashboard...</p>
        </div>
      </div>
    );
  }

  const latestReport = criReports[0] || null;
  const hasCRI = !!latestReport;

  // Build timeline data from reports (oldest first, max 5)
  const timelineData = [...criReports].reverse().slice(-5).map((r, i) => ({
    label: i === 0 ? "Week 1" : i === criReports.length - 1 ? "Current" : `Week ${i + 1}`,
    score: Math.round(r.overall_cri),
  }));

  const scores = hasCRI ? {
    aptitude: Math.round(latestReport.aptitude_score || 0),
    technical: Math.round(latestReport.technical_score || 0),
    communication: Math.round(latestReport.communication_score || 0),
    behavioral: Math.round(latestReport.behavioral_score || 0),
    overall: Math.round(latestReport.overall_cri || 0),
    // Aptitude sub-scores (stored in improvement_roadmap.aptitude_sub_scores)
    quantitative: Math.round(latestReport.improvement_roadmap?.aptitude_sub_scores?.quantitative || 0),
    logical: Math.round(latestReport.improvement_roadmap?.aptitude_sub_scores?.logical || 0),
    verbal: Math.round(latestReport.improvement_roadmap?.aptitude_sub_scores?.verbal || 0),
  } : null;

  // CRI helper functions (client-side fallback when backend not yet called)
  const POINTS_BRACKETS = {
    aptitude:      [[0,59,0],[60,74,10],[75,87,20],[88,100,30]],
    technical:     [[0,59,0],[60,74,15],[75,87,30],[88,100,40]],
    communication: [[0,59,0],[60,74,5],[75,87,10],[88,100,15]],
    hr:            [[0,59,0],[60,74,5],[75,87,10],[88,100,15]],
  };
  const calcModulePoints = (mod, score) => {
    for (const [lo, hi, pts] of (POINTS_BRACKETS[mod] || [])) if (score >= lo && score <= hi) return pts;
    return 0;
  };
  const getGuidance = (s) => s >= 88 ? "⭐ Module star earned!" : s >= 75 ? "Almost there — one more push!" : s >= 60 ? "Pass 1 mock test to advance" : "Needs Improvement — focus on fundamentals";
  const calcTotalPoints = (s) => calcModulePoints("aptitude", s.aptitude) + calcModulePoints("technical", s.technical) + calcModulePoints("communication", s.communication) + calcModulePoints("hr", s.behavioral);
  const calcTotalStars = (s) => (s.aptitude >= 88 ? 1 : 0) + (s.technical >= 88 ? 2 : 0) + (s.communication >= 88 ? 1 : 0) + (s.behavioral >= 88 ? 1 : 0);

  // Projected CRI: if student completes all recommended roadmap actions (+8+10+9+8 = 35 pts total / 4 categories = ~8-9 pts per category boost)
  // Each category gets +8 to +10 pts from roadmap, average +9 pts per category, overall CRI gains ~9 pts
  const ROADMAP_GAINS = { aptitude: 8, technical: 10, communication: 9, behavioral: 8 };
  const projectedCRI = hasCRI ? Math.min(100, Math.round(
    (Math.min(100, scores.aptitude + ROADMAP_GAINS.aptitude) +
     Math.min(100, scores.technical + ROADMAP_GAINS.technical) +
     Math.min(100, scores.communication + ROADMAP_GAINS.communication) +
     Math.min(100, scores.behavioral + ROADMAP_GAINS.behavioral)) / 4
  )) : null;

  return (
    <AuthGuard>
      <div className="min-h-screen" style={{ background: "linear-gradient(135deg, #e8f0fe 0%, #f0f4ff 40%, #fef3e8 100%)" }}>
        {showFreeModule && <FreeModulePopup onClose={() => setShowFreeModule(false)} />}
        {retakePromptModule && !showMasterCelebration && (
          <CRIRetakePrompt
            moduleKey={retakePromptModule}
            onRetake={() => { setRetakePromptModule(null); window.location.href = createPageUrl("CareerDiagnostic"); }}
            onLater={() => setRetakePromptModule(null)}
          />
        )}
        {showMasterCelebration && (
          <MasterCelebration
            moduleStatuses={{
              aptitude:      studentRecord?.aptitude_status,
              technical:     studentRecord?.technical_status,
              communication: studentRecord?.communication_status,
              hr:            studentRecord?.hr_status,
            }}
            studentRecord={studentRecord}
            onClose={() => { setShowMasterCelebration(false); setRetakePromptModule(null); }}
          />
        )}
        <div className="max-w-7xl mx-auto px-4 py-6 space-y-6">
          <CRIEngineHeader name={student.full_name} />
          {!hasCRI ? (
            <NoCRIState name={student.full_name} />
          ) : (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-4">
                  <CRIGaugeCard score={scores.overall} college={student.college} />
                </div>
                <div className="lg:col-span-8">
                  <ScoreBreakdown scores={scores} />
                </div>
              </div>

              <ModuleProgressBar
                moduleStatuses={{
                  aptitude:      studentRecord?.aptitude_status      || (scores.aptitude >= 88 ? "passed" : scores.aptitude > 0 ? "in_progress" : "not_started"),
                  technical:     studentRecord?.technical_status     || (scores.technical >= 88 ? "passed" : scores.technical > 0 ? "in_progress" : "not_started"),
                  communication: studentRecord?.communication_status || (scores.communication >= 88 ? "passed" : scores.communication > 0 ? "in_progress" : "not_started"),
                  hr:            studentRecord?.hr_status            || (scores.behavioral >= 88 ? "passed" : scores.behavioral > 0 ? "in_progress" : "not_started"),
                }}
                totalStars={studentRecord?.total_stars ?? (criData?.total_stars ?? calcTotalStars(scores))}
                totalPoints={studentRecord?.total_points ?? (criData?.total_points ?? calcTotalPoints(scores))}
                currentCRI={scores.overall}
              />
              {/* CRI Growth Engine */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8">
                  <CRIGrowthChart criReports={criReports} />
                </div>
                <div className="lg:col-span-4">
                  <PlacementProbabilityGauge cri={scores.overall} />
                </div>
              </div>
              <CRIBeforeAfterCard criReports={criReports} />
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                <div className="lg:col-span-8">
                  <NextActionPanel scores={scores} />
                </div>
                <div className="lg:col-span-4">
                  <ProjectedCRI projected={projectedCRI} current={scores.overall} scores={scores} />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </AuthGuard>
  );
}

export default DashboardInner;
