import test from "node:test";
import assert from "node:assert/strict";

import { computeTechModuleStatusesFromSnapshot, isAllTechModulesPassed, TECH_MODULE_IDS } from "../src/lib/techStatus.js";

const DSA_TESTS = [
  { id: "dsa-mock1", passingScore: 70 },
  { id: "dsa-mock2", passingScore: 70 },
  { id: "dsa-mock3", passingScore: 70 },
];

test("computeTechModuleStatusesFromSnapshot defaults to not_started", () => {
  const statuses = computeTechModuleStatusesFromSnapshot({}, DSA_TESTS);
  for (const id of TECH_MODULE_IDS) {
    assert.equal(statuses[id], "not_started");
  }
  assert.equal(isAllTechModulesPassed(statuses), false);
});

test("computeTechModuleStatusesFromSnapshot marks in_progress when some attempts exist", () => {
  const statuses = computeTechModuleStatusesFromSnapshot(
    {
      dsa_mock_scores: { "dsa-mock1": 50 },
      cn_mock_scores: { "cn-mock1": 40 },
    },
    DSA_TESTS,
  );
  assert.equal(statuses.dsa, "in_progress");
  assert.equal(statuses.cn, "in_progress");
  assert.equal(isAllTechModulesPassed(statuses), false);
});

test("computeTechModuleStatusesFromSnapshot marks passed when all required mocks pass", () => {
  const statuses = computeTechModuleStatusesFromSnapshot(
    {
      dsa_mock_scores: { "dsa-mock1": 70, "dsa-mock2": 71, "dsa-mock3": 100 },
      cn_mock_scores: { "cn-mock1": 70, "cn-mock2": 70, "cn-mock3": 70 },
      os_mock_scores: { "os-mock1": 70, "os-mock2": 70, "os-mock3": 70 },
      dbms_mock_scores: { "dbms-mock1": 70, "dbms-mock2": 70, "dbms-mock3": 70 },
      sql_mock_scores: { "sql-mock1": 70, "sql-mock2": 70, "sql-mock3": 70 },
      c_mock_scores: { "c-mock1": 70, "c-mock2": 70, "c-mock3": 70 },
      oop_mock_scores: { "oop-mock1": 70, "oop-mock2": 70, "oop-mock3": 70 },
    },
    DSA_TESTS,
  );

  assert.equal(isAllTechModulesPassed(statuses), true);
  for (const id of TECH_MODULE_IDS) {
    assert.equal(statuses[id], "passed");
  }
});

