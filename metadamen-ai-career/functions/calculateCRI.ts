import { createClientFromRequest } from 'npm:@base44/sdk@0.8.20';

// CRI Constants
const PASS_THRESHOLD = 88;

const POINTS_BRACKETS = {
  aptitude:      [[0, 59, 0], [60, 74, 10], [75, 87, 20], [88, 100, 30]],
  technical:     [[0, 59, 0], [60, 74, 15], [75, 87, 30], [88, 100, 40]],
  communication: [[0, 59, 0], [60, 74,  5], [75, 87, 10], [88, 100, 15]],
  hr:            [[0, 59, 0], [60, 74,  5], [75, 87, 10], [88, 100, 15]],
};

const MODULE_STARS = { aptitude: 1, technical: 2, communication: 1, hr: 1 };

function calcModulePoints(module, avgScore) {
  const score = Math.max(0, Math.min(100, avgScore));
  for (const [low, high, pts] of POINTS_BRACKETS[module]) {
    if (score >= low && score <= high) {
      return { points: pts, star: score >= PASS_THRESHOLD };
    }
  }
  return { points: 0, star: false };
}

function getNextActionHint(moduleCRI) {
  const needed = [];
  if (!moduleCRI.aptitude?.star)      needed.push("Aptitude mock tests (score ≥88%)");
  if (!moduleCRI.technical?.star)     needed.push("Technical mock tests (score ≥88%)");
  if (!moduleCRI.communication?.star) needed.push("Communication mock test (score ≥88%)");
  if (!moduleCRI.hr?.star)            needed.push("HR Interview mock test (score ≥88%)");
  if (needed.length === 0) return "🎉 You are Placement Ready! All 5 stars earned.";
  return `Complete: ${needed.join(" and ")} to reach placement-ready.`;
}

function getModuleGuidance(avgScore) {
  if (avgScore < 60) return "Needs Improvement — focus on fundamentals";
  if (avgScore < 75) return "Pass 1 mock test to advance";
  if (avgScore < 88) return "Almost there — one more push!";
  return "⭐ Module star earned!";
}

export function calculateCRI(scores) {
  // scores: { aptitude, technical, communication, hr }
  let totalPoints = 0;
  let totalStars = 0;
  const moduleCRI = {};

  for (const mod of ["aptitude", "technical", "communication", "hr"]) {
    const avg = Math.round(scores[mod] || 0);
    const { points, star } = calcModulePoints(mod, avg);
    const starsEarned = star ? MODULE_STARS[mod] : 0;
    totalPoints += points;
    totalStars += starsEarned;
    moduleCRI[mod] = {
      avg_score: avg,
      points,
      star,
      stars_earned: starsEarned,
      max_stars: MODULE_STARS[mod],
      max_points: POINTS_BRACKETS[mod][3][2],
      guidance: getModuleGuidance(avg),
    };
  }

  return {
    total_points: totalPoints,
    total_stars: totalStars,
    placement_ready: totalStars === 5,
    modules: moduleCRI,
    next_action_hint: getNextActionHint(moduleCRI),
  };
}

Deno.serve(async (req) => {
  try {
    const base44 = createClientFromRequest(req);
    const user = await base44.auth.me();
    if (!user) return Response.json({ error: "Unauthorized" }, { status: 401 });

    const body = await req.json().catch(() => ({}));

    // If scores provided in body, calculate and optionally save
    if (body.scores) {
      const result = calculateCRI(body.scores);

      // Optionally save to latest CRIReport for this user
      if (body.save) {
        const reports = await base44.entities.CRIReport.filter({ user_id: body.user_id || user.id });
        if (reports && reports.length > 0) {
          await base44.entities.CRIReport.update(reports[0].id, {
            cri_points: result.total_points,
            cri_stars: result.total_stars,
            placement_ready: result.placement_ready,
            module_cri: result.modules,
          });
        }
      }
      return Response.json({ status: "success", cri: result });
    }

    // Otherwise fetch from DB and calculate from stored scores
    const userId = body.user_id || user.id;
    const reports = await base44.entities.CRIReport.filter({ user_id: userId }, "-created_date", 1);
    if (!reports || reports.length === 0) {
      return Response.json({ status: "no_report", cri: null });
    }

    const r = reports[0];
    const scores = {
      aptitude:      r.aptitude_score || 0,
      technical:     r.technical_score || 0,
      communication: r.communication_score || 0,
      hr:            r.behavioral_score || 0,
    };
    const result = calculateCRI(scores);

    // Auto-save back if not already stored
    if (r.cri_points === undefined || r.cri_points === null) {
      await base44.entities.CRIReport.update(r.id, {
        cri_points: result.total_points,
        cri_stars: result.total_stars,
        placement_ready: result.placement_ready,
        module_cri: result.modules,
      });
    }

    return Response.json({ status: "success", cri: result });
  } catch (error) {
    return Response.json({ error: error.message }, { status: 500 });
  }
});