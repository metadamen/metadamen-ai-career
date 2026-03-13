import { base44 } from "@/api/base44Client";
import { getStoredAuthEmail, getStoredAuthUserId } from "@/lib/studentAuth";

const MODULE_AWARDS = {
  aptitude: { stars: 1, points: 30 },
  technical: { stars: 2, points: 40 },
  communication: { stars: 1, points: 15 },
  hr: { stars: 1, points: 15 },
};

export async function upsertLatestReportSnapshot(patch) {
  const uid = getStoredAuthUserId();
  if (!uid) return null;

  const reports = await base44.entities.CRIReport.filter({ user_id: uid }, "-created_date", 1);
  const report = reports?.[0] || null;
  const snap = report?.answers_snapshot || {};
  const nextSnap = { ...snap, ...patch };

  if (report?.id) {
    await base44.entities.CRIReport.update(report.id, { answers_snapshot: nextSnap });
    return { reportId: report.id, userId: uid };
  }

  const created = await base44.entities.CRIReport.create({ user_id: uid, overall_cri: 0, answers_snapshot: nextSnap });
  return { reportId: created?.id, userId: uid };
}

export async function awardStudentModulePass(moduleKey, score, passingScore = 88) {
  const numericScore = Number(score || 0);
  const uid = getStoredAuthUserId();
  if (!uid) return { awarded: false, reason: "no_user" };

  const email = getStoredAuthEmail();
  const students = email
    ? await base44.entities.Student.filter({ email }, "-created_date", 1)
    : await base44.entities.Student.filter({ id: uid }, "-created_date", 1);
  const student = students?.[0];
  if (!student) return { awarded: false, reason: "no_student" };

  const award = MODULE_AWARDS[moduleKey];
  if (!award) return { awarded: false, reason: "unknown_module" };

  const statusField = `${moduleKey}_status`;
  const starField = `${moduleKey}_star`;
  const pointsField = `${moduleKey}_points`;
  if (student?.[statusField] === "passed") return { awarded: false, reason: "already_passed" };

  // Persist an in-progress state for cross-device visibility even if the user hasn't passed yet.
  if (numericScore > 0 && numericScore < passingScore) {
    if (student?.[statusField] !== "in_progress") {
      await base44.entities.Student.update(student.id, { [statusField]: "in_progress" });
    }
    return { awarded: false, reason: "in_progress" };
  }

  if (numericScore < passingScore) return { awarded: false, reason: "below_threshold" };

  const update = {
    [statusField]: "passed",
    [starField]: award.stars,
    [pointsField]: award.points,
    total_stars: (student.total_stars || 0) + award.stars,
    total_points: (student.total_points || 0) + award.points,
  };

  await base44.entities.Student.update(student.id, update);
  return { awarded: true };
}
