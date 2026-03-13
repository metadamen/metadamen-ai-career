// Client-side CRI calculation (mirrors the logic in functions/calculateCRI.ts).
// This avoids reliance on Base44 backend functions, which may be disabled on some plans.

const PASS_THRESHOLD = 88;

const POINTS_BRACKETS = {
  aptitude: [
    [0, 59, 0],
    [60, 74, 10],
    [75, 87, 20],
    [88, 100, 30],
  ],
  technical: [
    [0, 59, 0],
    [60, 74, 15],
    [75, 87, 30],
    [88, 100, 40],
  ],
  communication: [
    [0, 59, 0],
    [60, 74, 5],
    [75, 87, 10],
    [88, 100, 15],
  ],
  hr: [
    [0, 59, 0],
    [60, 74, 5],
    [75, 87, 10],
    [88, 100, 15],
  ],
};

const MODULE_STARS = { aptitude: 1, technical: 2, communication: 1, hr: 1 };

function calcModulePoints(moduleKey, avgScore) {
  const score = Math.max(0, Math.min(100, avgScore));
  for (const [low, high, pts] of POINTS_BRACKETS[moduleKey] || []) {
    if (score >= low && score <= high) return { points: pts, star: score >= PASS_THRESHOLD };
  }
  return { points: 0, star: false };
}

function getModuleGuidance(avgScore) {
  if (avgScore < 60) return "Needs Improvement — focus on fundamentals";
  if (avgScore < 75) return "Pass 1 mock test to advance";
  if (avgScore < 88) return "Almost there — one more push!";
  return "⭐ Module star earned!";
}

function getNextActionHint(moduleCRI) {
  const needed = [];
  if (!moduleCRI.aptitude?.star) needed.push("Aptitude mock tests (score ≥88%)");
  if (!moduleCRI.technical?.star) needed.push("Technical mock tests (score ≥88%)");
  if (!moduleCRI.communication?.star) needed.push("Communication mock test (score ≥88%)");
  if (!moduleCRI.hr?.star) needed.push("HR Interview mock test (score ≥88%)");
  if (needed.length === 0) return "🎉 You are Placement Ready! All 5 stars earned.";
  return `Complete: ${needed.join(" and ")} to reach placement-ready.`;
}

export function calculateCRI(scores) {
  // scores: { aptitude, technical, communication, hr }
  let totalPoints = 0;
  let totalStars = 0;
  const modules = {};

  for (const mod of ["aptitude", "technical", "communication", "hr"]) {
    const avg = Math.round(scores?.[mod] || 0);
    const { points, star } = calcModulePoints(mod, avg);
    const starsEarned = star ? (MODULE_STARS[mod] || 0) : 0;

    totalPoints += points;
    totalStars += starsEarned;

    modules[mod] = {
      avg_score: avg,
      points,
      star,
      stars_earned: starsEarned,
      max_stars: MODULE_STARS[mod] || 0,
      max_points: (POINTS_BRACKETS[mod]?.[3]?.[2]) ?? 0,
      guidance: getModuleGuidance(avg),
    };
  }

  return {
    total_points: totalPoints,
    total_stars: totalStars,
    placement_ready: totalStars === 5,
    modules,
    next_action_hint: getNextActionHint(modules),
  };
}

