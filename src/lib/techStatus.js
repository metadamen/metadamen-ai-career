export const TECH_MODULE_IDS = ["dsa", "cn", "os", "dbms", "sql", "c", "oop"];

export const OTHER_TECH_MODULES_CONFIG = {
  cn: { ids: ["cn-mock1", "cn-mock2", "cn-mock3"], passingScore: 70 },
  os: { ids: ["os-mock1", "os-mock2", "os-mock3"], passingScore: 70 },
  dbms: { ids: ["dbms-mock1", "dbms-mock2", "dbms-mock3"], passingScore: 70 },
  sql: { ids: ["sql-mock1", "sql-mock2", "sql-mock3"], passingScore: 70 },
  c: { ids: ["c-mock1", "c-mock2", "c-mock3"], passingScore: 70 },
  oop: { ids: ["oop-mock1", "oop-mock2", "oop-mock3"], passingScore: 70 },
};

export function computeTechModuleStatusesFromSnapshot(snapshot, dsaMockTests) {
  const snap = snapshot || {};
  const statuses = {};

  // DSA uses per-test passing thresholds when definitions are available.
  const dsaScores = snap.dsa_mock_scores || {};
  if (Array.isArray(dsaMockTests) && dsaMockTests.length > 0) {
    const allPassed = dsaMockTests.every(t => (dsaScores[t.id] || 0) >= t.passingScore);
    const anyAttempted = dsaMockTests.some(t => dsaScores[t.id] !== undefined);
    statuses.dsa = allPassed ? "passed" : anyAttempted ? "in_progress" : "not_started";
  } else if (!dsaScores || Object.keys(dsaScores).length === 0) {
    statuses.dsa = "not_started";
  } else {
    const allPassed = Object.values(dsaScores).every(s => (s || 0) >= 70);
    statuses.dsa = allPassed ? "passed" : "in_progress";
  }

  for (const [id, config] of Object.entries(OTHER_TECH_MODULES_CONFIG)) {
    const scores = snap[`${id}_mock_scores`];
    if (!scores || Object.keys(scores).length === 0) {
      statuses[id] = "not_started";
      continue;
    }
    const allPassed = config.ids.every(mockId => (scores[mockId] || 0) >= config.passingScore);
    const anyAttempted = config.ids.some(mockId => scores[mockId] !== undefined);
    statuses[id] = allPassed ? "passed" : anyAttempted ? "in_progress" : "not_started";
  }

  for (const id of TECH_MODULE_IDS) {
    if (!statuses[id]) statuses[id] = "not_started";
  }
  return statuses;
}

export function isAllTechModulesPassed(statuses) {
  return TECH_MODULE_IDS.every(id => statuses?.[id] === "passed");
}

