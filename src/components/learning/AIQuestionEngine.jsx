/**
 * AI Question Engine — v7
 * KEY CHANGE: We NO LONGER trust the AI's numeric "answer" index.
 * Instead, we ask the AI for "correct_answer_text" and resolve the index
 * ourselves by finding which option exactly matches that text.
 * Questions where correct_answer_text doesn't match any option are REJECTED.
 */

import { base44 } from "@/api/base44Client";
import { useState, useEffect } from "react";

// ─── Cache helpers ────────────────────────────────────────────────────────────
const CACHE_VERSION = "v8";

function getCacheKey(topic, type, count) {
  const today = new Date().toISOString().split("T")[0];
  return `ai_q_${CACHE_VERSION}_${topic}_${type}_${count}_${today}`;
}

function loadCache(key) {
  try { const raw = localStorage.getItem(key); if (raw) return JSON.parse(raw); } catch (_) {}
  return null;
}

function saveCache(key, data) {
  try {
    const today = new Date().toISOString().split("T")[0];
    for (let i = localStorage.length - 1; i >= 0; i--) {
      const k = localStorage.key(i);
      if (k && k.startsWith("ai_q_") && !k.includes(today)) localStorage.removeItem(k);
    }
    localStorage.setItem(key, JSON.stringify(data));
  } catch (_) {}
}

// ─── Core: resolve answer index from correct_answer_text ─────────────────────

/**
 * Given a question object from the AI, resolve the correct 0-based index
 * purely from correct_answer_text. Returns null if it can't be resolved.
 */
function resolveAnswerIndex(q) {
  if (!q || !Array.isArray(q.options) || q.options.length !== 4) return null;
  const options = q.options.map(o => (typeof o === "string" ? o.trim() : String(o)));

  if (!q.correct_answer_text) return null;

  const target = String(q.correct_answer_text).trim();
  const targetLower = target.toLowerCase();

  // 1. Exact match
  let idx = options.findIndex(o => o === target);
  if (idx !== -1) return { options, idx };

  // 2. Case-insensitive match
  idx = options.findIndex(o => o.toLowerCase() === targetLower);
  if (idx !== -1) return { options, idx };

  // 3. Normalised match (strip punctuation, extra spaces)
  const norm = s => s.toLowerCase().replace(/\s+/g, " ").replace(/[^\w\s]/g, "").trim();
  const normTarget = norm(target);
  idx = options.findIndex(o => norm(o) === normTarget);
  if (idx !== -1) return { options, idx };

  // Could not match — reject
  return null;
}

// ─── Validation ───────────────────────────────────────────────────────────────

export function validateQuestion(q) {
  if (!q || typeof q.q !== "string" || q.q.trim().length < 5) return false;
  if (!Array.isArray(q.options) || q.options.length !== 4) return false;

  const opts = q.options.map(o => (typeof o === "string" ? o.trim() : ""));
  if (opts.some(o => o.length === 0)) return false;
  if (new Set(opts.map(o => o.toLowerCase())).size !== 4) return false;

  const ans = typeof q.answer === "number" ? Math.round(q.answer) : parseInt(q.answer, 10);
  if (isNaN(ans) || ans < 0 || ans > 3) return false;
  if (!opts[ans] || opts[ans].length === 0) return false;

  return true;
}

// ─── Normalise: resolve index from text, reject if impossible ────────────────

function normaliseQuestion(q) {
  const resolved = resolveAnswerIndex(q);

  // If we couldn't match correct_answer_text to any option, reject by returning null
  if (!resolved) return null;

  return {
    q: q.q.trim(),
    options: resolved.options,
    answer: resolved.idx,
    correct_answer_text: q.correct_answer_text,
    source: q.source,
  };
}

// ─── AI generation call ───────────────────────────────────────────────────────

async function generateBatch(topic, type, count, difficulty, uniqueSeed) {
  const difficultyGuide = {
    Easy:   "basic conceptual, beginner level, straightforward",
    Medium: "intermediate level, requires understanding of concepts",
    Hard:   "advanced, tricky, requires deep knowledge and analysis",
    Mixed:  "mix of easy, medium, and hard difficulty levels",
  }[difficulty] || "medium difficulty";

  const res = await base44.integrations.Core.InvokeLLM({
    model: "claude_sonnet_4_6",
    prompt: `You are a mathematically accurate aptitude question generator for Indian campus placements (TCS, Infosys, Wipro, Accenture, Cognizant).

Generate exactly ${count} multiple-choice questions on: "${topic}".
Difficulty: ${difficultyGuide}.
Unique seed (use for variety): ${uniqueSeed}

CRITICAL — MATHEMATICAL ACCURACY:
Before writing any question, SOLVE IT YOURSELF step by step in your head and VERIFY the answer is correct.
Common topics and VERIFIED correct formulas and worked examples:

TIME & WORK:
- Rate of A = 1/A per day, Rate of B = 1/B per day
- Combined rate = 1/A + 1/B
- Work done together in t days = t × (1/A + 1/B)
- Remaining work after B leaves = 1 - work_done; A finishes in remaining / (1/A) days
- VERIFIED EXAMPLE: A=12 days, B=18 days, work together 4 days then B leaves.
  Combined rate = 1/12 + 1/18 = 5/36. Work in 4 days = 20/36 = 5/9.
  Remaining = 4/9. A finishes in (4/9)/(1/12) = 48/9 = 5.33 days. ✅ Answer: 5.33 days

TRAINS & RELATIVE SPEED:
- Opposite directions: relative speed = sum of speeds
- Same direction: relative speed = difference of speeds
- Time = total distance / relative speed
- Convert km/h to m/s: multiply by 5/18
- VERIFIED EXAMPLE: trains 200m + 150m opposite directions at 60 + 90 = 150 km/h = 41.67 m/s
  Time = 350 / 41.67 = 8.4 sec ✅

BOATS & STREAMS:
- Downstream speed = boat + stream; Upstream speed = boat - stream
- Boat speed = (downstream + upstream) / 2
- Stream speed = (downstream - upstream) / 2
- VERIFIED EXAMPLE: 30km upstream in 5h → 6 km/h; 30km downstream in 3h → 10 km/h
  Boat speed = (6+10)/2 = 8 km/h ✅

PIPES & CISTERNS:
- Fill rate = +1/T; Empty rate = -1/T; Net rate = sum of all rates
- VERIFIED EXAMPLE: Fill in 6h (+1/6), empty in 9h (-1/9). Net = 1/6 - 1/9 = 1/18. Time = 18h ✅

LOGARITHMS:
- log_b(x) + log_b(y) = log_b(xy)
- log_b(xy) = n means xy = b^n
- VERIFIED EXAMPLE: log₃(x-1) + log₃(x-3) = 2 → (x-1)(x-3) = 9 → x²-4x+3=9 → x²-4x-6=0
  x = (4 ± √40)/2 = 2 ± √10. x = 2+√10 ≈ 5.16. Nearest valid integer option = 6 ✅ (x=5 gives log₃(4)+log₃(2)=log₃(8)≠2)

PERCENTAGES / DATA INTERPRETATION:
- Percentage of X in total = X / total × 100
- VERIFIED EXAMPLE: Dept E = 220, Total = 120+150+180+130+220 = 800. E% = 220/800×100 = 27.5% ✅

RATIO & PROPORTION:
- To combine a:b and b:c, make b equal by LCM
- VERIFIED EXAMPLE: a:b=5:7, b:c=3:4. LCM(7,3)=21. a:b=15:21, b:c=21:28. a:c=15:28 ✅

PERMUTATIONS / ARRANGEMENTS:
- Word arrangements with repeated letters = n! / (r1! × r2! × ...)
- VERIFIED EXAMPLE: SUCCESS = S(3),U(1),C(2),E(1) = 7 letters. 7!/(3!×2!) = 5040/12 = 420
  NOTE: 2520 is WRONG for SUCCESS. Correct answer is 420.

PROBABILITY - AP TRIPLES:
- Count APs from 1–10: d=1:8, d=2:6, d=3:4, d=4:2 → total 20 APs
- Total ways C(10,3) = 120. Probability = 20/120 = 1/6
- NOTE: 1/12 and 2/15 are both WRONG for this problem. Correct answer is 1/6.

REMAINDER THEOREM:
- (a mod n)^k mod n: find pattern
- VERIFIED: 17^100 mod 16 → 17≡1(mod 16) → 1^100=1 ✅
- VERIFIED: 7^100 mod 6 → 7≡1(mod 6) → 1^100=1 ✅

NUMBER OF DIGITS:
- Digits in N = floor(log10(N)) + 1 = floor(n × log10(base)) + 1
- VERIFIED: 2^100 → floor(100 × 0.3010) + 1 = floor(30.1) + 1 = 31 ✅

LCM & HCF:
- LCM × HCF = product of two numbers (for exactly two numbers only)
- VERIFIED: HCF=18, product=11664 → LCM = 11664/18 = 648 ✅
- VERIFIED: LCM(72,120,180) = 2³×3²×5 = 360 ✅

PROFIT & LOSS:
- Profit % = (SP-CP)/CP × 100  →  SP = CP × (1 + profit%/100)

SIMPLE & COMPOUND INTEREST:
- Simple Interest = P×R×T/100
- Compound Interest = P×(1+R/100)^T - P

AVERAGE SPEED:
- Average speed = 2ab/(a+b) for equal distances

OUTPUT RULES:
1. Each question has EXACTLY 4 options.
2. Exactly ONE option is the mathematically correct answer.
3. The other 3 options must be WRONG (common mistakes, nearby numbers) — not the same as the correct answer.
4. No duplicate options.
5. "correct_answer_text" = the EXACT TEXT of the correct option (copy it verbatim from options array).
6. "solution" = brief working (e.g. "SP = 200 × 1.3 = 260") — this forces you to verify your answer.
7. Do NOT embed the answer in the question text.

SELF-VERIFY for every question:
  Step 1: Solve the question mathematically.
  Step 2: Write that answer as one of the 4 options.
  Step 3: Set correct_answer_text = that option's exact text.
  Step 4: Confirm no other option equals that value.

Return JSON:
{
  "questions": [
    {
      "q": "<question text>",
      "options": ["<A>", "<B>", "<C>", "<D>"],
      "answer": <0|1|2|3>,
      "correct_answer_text": "<verbatim text of correct option>",
      "solution": "<brief working showing how you got the answer>"
    }
  ]
}`,
    response_json_schema: {
      type: "object",
      properties: {
        questions: {
          type: "array",
          items: {
            type: "object",
            properties: {
              q:                   { type: "string" },
              options:             { type: "array", items: { type: "string" } },
              answer:              { type: "number" },
              correct_answer_text: { type: "string" },
              solution:            { type: "string" },
            },
            required: ["q", "options", "answer", "correct_answer_text", "solution"],
          },
        },
      },
    },
  });

  return res?.questions || [];
}

// ─── Main exported function ───────────────────────────────────────────────────

export async function getAIQuestions(
  topic,
  type,
  count,
  difficulty = "Medium",
  fallbackQuestions = [],
  noCache = false
) {
  if (!noCache && type !== "practice") {
    const cacheKey = getCacheKey(topic, `${type}_${difficulty}`, count);
    const cached = loadCache(cacheKey);
    if (cached && cached.length >= count) return cached.slice(0, count);
  }

  const collected = [];
  const MAX_RETRIES = 3;

  for (let attempt = 0; attempt < MAX_RETRIES && collected.length < count; attempt++) {
    const needed = count - collected.length;
    const requestCount = needed + Math.max(4, Math.ceil(needed * 0.4));
    const seed = `${new Date().toISOString()}-${Math.random().toString(36).slice(2)}`;

    try {
      const raw = await generateBatch(topic, type, requestCount, difficulty, seed);
      const valid = raw
        .map(normaliseQuestion)
        .filter(q => q !== null)           // reject questions where text didn't match
        .filter(validateQuestion)
        .filter(q => !collected.some(c => c.q.trim().toLowerCase() === q.q.trim().toLowerCase()));
      collected.push(...valid);
    } catch (_) {
      // continue
    }
  }

  if (collected.length >= count) {
    const final = collected.slice(0, count);
    if (type !== "practice") {
      saveCache(getCacheKey(topic, `${type}_${difficulty}`, count), final);
    }
    return final;
  }

  // Pad with static fallback questions
  if (fallbackQuestions.length > 0) {
    const validFallbacks = fallbackQuestions
      .filter(validateQuestion)
      .filter(q => !collected.some(c => c.q.trim().toLowerCase() === q.q.trim().toLowerCase()));
    collected.push(...validFallbacks);
  }

  return collected.slice(0, count);
}

// ─── React hook ───────────────────────────────────────────────────────────────

export function useAIQuestions(topic, type, count, difficulty = "Medium", fallbackQuestions = [], refreshKey = 0) {
  const [questions, setQuestions] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setQuestions(null);
    setError(false);

    getAIQuestions(topic, type, count, difficulty, fallbackQuestions, true)
      .then(qs => {
        if (cancelled) return;
        if (qs && qs.length > 0) {
          setQuestions(qs);
          setError(false);
        } else {
          setError(true);
          setQuestions(fallbackQuestions.slice(0, count));
        }
        setLoading(false);
      })
      .catch(() => {
        if (cancelled) return;
        setError(true);
        setQuestions(fallbackQuestions.slice(0, count));
        setLoading(false);
      });

    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [topic, difficulty, count, refreshKey]);

  return { questions, loading, error };
}

// ─── Helper ───────────────────────────────────────────────────────────────────
export function getTopicKey(subject, topicName) {
  return `${subject} - ${topicName}`;
}